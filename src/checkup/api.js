import { majors, sampleQuestionBank, sections } from './questionBank.js'

const SESSION_KEY = 'inocheckup-checkup-session'
const PROFILE_KEY = 'inocheckup-checkup-profiles'
const ATTEMPT_KEY = 'inocheckup-checkup-attempts'
const BANK_KEY = 'inocheckup-checkup-question-bank'
const ACCOUNTS_KEY = 'inocheckup-checkup-accounts'

const wait = () => new Promise((resolve) => window.setTimeout(resolve, 90))
const clone = (value) => JSON.parse(JSON.stringify(value))
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))
const id = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`

export async function getCurrentUser() {
  await wait()
  return read(SESSION_KEY, null)
}

async function passwordDigest(password) {
  if (!globalThis.crypto?.subtle) throw new Error('Browser ini tidak mendukung penyimpanan akun demo. Coba browser modern di localhost/HTTPS.')
  const bytes = new TextEncoder().encode(password)
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

function defaultAccounts() {
  return [{ email: 'peserta@inocheckup.id', name: 'Peserta Demo', passwordHash: null, demo: true }]
}

export async function authenticateParticipant(email, password) {
  await wait()
  const normalizedEmail = email.trim().toLowerCase()
  const accounts = read(ACCOUNTS_KEY, defaultAccounts())
  const account = accounts.find((item) => item.email === normalizedEmail)
  const validDemo = account?.demo && password === 'checkup-demo-2026'
  const validAccount = account?.passwordHash && await passwordDigest(password) === account.passwordHash
  if (!account || (!validDemo && !validAccount)) throw new Error('Email atau kata sandi tidak cocok.')
  sessionStorage.removeItem('inocheckup-admin-demo-session')
  sessionStorage.removeItem('inocheckup-admin-splash')
  const user = { email: account.email, name: account.name, role: 'participant' }
  write(SESSION_KEY, user)
  window.dispatchEvent(new Event('inocheckup-participant-change'))
  return clone(user)
}

export async function registerParticipant({ name, email, password }) {
  await wait()
  const normalizedEmail = email.trim().toLowerCase()
  const accounts = read(ACCOUNTS_KEY, defaultAccounts())
  if (accounts.some((item) => item.email === normalizedEmail)) throw new Error('Email ini sudah terdaftar. Silakan masuk.')
  const account = { email: normalizedEmail, name: name.trim(), passwordHash: await passwordDigest(password), demo: false }
  write(ACCOUNTS_KEY, [...accounts, account])
  sessionStorage.removeItem('inocheckup-admin-demo-session')
  sessionStorage.removeItem('inocheckup-admin-splash')
  const user = { email: account.email, name: account.name, role: 'participant' }
  write(SESSION_KEY, user)
  window.dispatchEvent(new Event('inocheckup-participant-change'))
  return clone(user)
}

export async function logoutParticipant() {
  await wait()
  localStorage.removeItem(SESSION_KEY)
  window.dispatchEvent(new Event('inocheckup-participant-change'))
}

export async function getParticipantProfile(email) {
  await wait()
  const profiles = read(PROFILE_KEY, {})
  return profiles[email.trim().toLowerCase()] || null
}

export async function saveParticipantProfile(email, profile) {
  await wait()
  const profiles = read(PROFILE_KEY, {})
  const normalizedEmail = email.trim().toLowerCase()
  profiles[normalizedEmail] = { ...profile, email: normalizedEmail, updatedAt: new Date().toISOString() }
  write(PROFILE_KEY, profiles)
  const user = read(SESSION_KEY, null)
  if (user?.email === normalizedEmail) {
    write(SESSION_KEY, { ...user, name: profile.name })
    window.dispatchEvent(new Event('inocheckup-participant-change'))
  }
  return clone(profiles[normalizedEmail])
}

export async function getQuestionBank(filters = {}) {
  await wait()
  const bank = read(BANK_KEY, sampleQuestionBank)
  return clone(bank.filter((question) => (!filters.major || question.major === filters.major) && (!filters.section || question.section === filters.section)))
}

export async function saveBankQuestion(question) {
  await wait()
  const bank = read(BANK_KEY, sampleQuestionBank)
  const saved = { ...question, id: question.id || `custom-${id()}` }
  const index = bank.findIndex((item) => item.id === saved.id)
  if (index < 0) bank.unshift(saved)
  else bank[index] = saved
  write(BANK_KEY, bank)
  return clone(saved)
}

export async function deleteBankQuestion(questionId) {
  await wait()
  const bank = read(BANK_KEY, sampleQuestionBank).filter((question) => question.id !== questionId)
  write(BANK_KEY, bank)
}

export async function beginAttempt(major, user, participantData) {
  await wait()
  if (!majors.includes(major)) throw new Error('Jurusan tidak dikenali.')
  const attempts = read(ATTEMPT_KEY, [])
  const existing = attempts.find((item) => item.email === user.email && item.major === major && item.status === 'in_progress')
  if (existing) return clone(existing)
  const timeLeft = Object.fromEntries(sections.map((section) => [section.id, section.duration * 60]))
  const attempt = {
    id: id(), email: user.email, name: participantData.name, major,
    participantType: participantData.participantType,
    participantData: clone(participantData), status: 'in_progress',
    sectionIndex: 0, questionIndex: 0, answers: {}, flagged: [], timeLeft,
    startedAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  }
  write(ATTEMPT_KEY, [attempt, ...attempts])
  return clone(attempt)
}

export async function getAttempt(attemptId) {
  await wait()
  const attempt = read(ATTEMPT_KEY, []).find((item) => item.id === attemptId)
  return attempt ? clone(attempt) : null
}

export async function getActiveAttempt(email, major) {
  await wait()
  const attempt = read(ATTEMPT_KEY, []).find((item) => item.email === email && item.major === major && item.status === 'in_progress')
  return attempt ? clone(attempt) : null
}

export async function saveAttempt(attempt) {
  const attempts = read(ATTEMPT_KEY, [])
  const updated = { ...attempt, updatedAt: new Date().toISOString() }
  const index = attempts.findIndex((item) => item.id === updated.id)
  if (index < 0) throw new Error('Tes tidak ditemukan.')
  attempts[index] = updated
  write(ATTEMPT_KEY, attempts)
  return clone(updated)
}

export async function getAttempts(email) {
  await wait()
  return clone(read(ATTEMPT_KEY, []).filter((attempt) => !email || attempt.email === email))
}

export async function gradeAttempt(attempt) {
  await wait()
  const bank = read(BANK_KEY, sampleQuestionBank).filter((question) => question.major === attempt.major)
  const sectionScores = Object.fromEntries(sections.map((section) => {
    const questions = bank.filter((question) => question.section === section.id)
    const correct = questions.filter((question) => attempt.answers[question.id] === question.answer).length
    return [section.id, { score: questions.length ? Math.round((correct / questions.length) * 100) : 0, correct, total: questions.length, weight: section.weight }]
  }))
  const finalScore = Math.round(sections.reduce((total, section) => total + sectionScores[section.id].score * section.weight, 0))
  const rating = finalScore >= 85 ? { stars: 5, label: 'Sangat siap' } : finalScore >= 70 ? { stars: 4, label: 'Siap' } : finalScore >= 55 ? { stars: 3, label: 'Cukup' } : { stars: 2, label: 'Belum siap' }
  const ordered = sections.map((section) => ({ section: section.id, score: sectionScores[section.id].score })).sort((a, b) => b.score - a.score)
  const result = {
    ...attempt,
    status: 'submitted',
    submittedAt: new Date().toISOString(),
    finalScore,
    rating,
    sectionScores,
    strengths: ordered.filter((item) => item.score >= 70).map((item) => item.section),
    improvements: ordered.filter((item) => item.score < 70).map((item) => item.section),
    courseSuggestion: {
      Perkantoran: 'Microsoft Office untuk Administrasi Profesional',
      RPL: 'Fundamental Pemrograman dan Pengembangan Web',
      TKJ: 'Jaringan Komputer dan Keamanan Dasar',
      DKV: 'Desain Visual dan Komunikasi Kreatif',
      'Pemasaran/Marketing': 'Digital Marketing dan Analisis Kampanye',
    }[attempt.major],
  }
  const attempts = read(ATTEMPT_KEY, [])
  const index = attempts.findIndex((item) => item.id === attempt.id)
  if (index < 0) throw new Error('Tes tidak ditemukan.')
  attempts[index] = result
  write(ATTEMPT_KEY, attempts)
  return clone(result)
}

export async function getAdminResults(filters = {}) {
  await wait()
  return clone(read(ATTEMPT_KEY, []).filter((attempt) => attempt.status === 'submitted'
    && (!filters.major || attempt.major === filters.major)
    && (!filters.rating || attempt.rating?.stars === Number(filters.rating))
    && (!filters.participantType || attempt.participantType === filters.participantType))
    .sort((a, b) => (b.finalScore || 0) - (a.finalScore || 0)))
}
