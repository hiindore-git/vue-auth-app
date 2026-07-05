import { reactive } from 'vue'

const USERS_KEY = 'vue-auth-app:users'
const SESSION_KEY = 'vue-auth-app:session'

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null
  } catch {
    return null
  }
}

export const state = reactive({
  currentUser: loadSession()
})

export function signUp({ username, companyName, password }) {
  const users = loadUsers()

  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    throw new Error('That username is already taken.')
  }

  const user = { username, companyName, password }
  users.push(user)
  saveUsers(users)

  // Auto sign in after successful sign up
  const session = { username, companyName }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  state.currentUser = session

  return session
}

export function signIn({ username, password }) {
  const users = loadUsers()
  const user = users.find(
    (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
  )

  if (!user) {
    throw new Error('Username or password is incorrect.')
  }

  const session = { username: user.username, companyName: user.companyName }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  state.currentUser = session

  return session
}

export function signOut() {
  localStorage.removeItem(SESSION_KEY)
  state.currentUser = null
}
