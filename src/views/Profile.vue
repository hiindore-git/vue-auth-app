<template>
  <div class="profile">
    <header class="profile__topbar">
      <span class="brand-mark" style="color: var(--brass-dark)">
        <span class="brand-mark__glyph" style="border-color: var(--brass-dark); color: var(--ink)">R</span>
        Registry
      </span>
      <button class="btn btn-ghost" @click="handleSignOut">Sign out</button>
    </header>

    <main class="profile__main">
      <div class="profile__card">
        <div class="profile__avatar">{{ initials }}</div>
        <div>
          <h1>{{ user?.username }}</h1>
          <p class="profile__company">{{ user?.companyName }}</p>
        </div>
      </div>

      <dl class="profile__details">
        <div>
          <dt>Username</dt>
          <dd>{{ user?.username }}</dd>
        </div>
        <div>
          <dt>Company name</dt>
          <dd>{{ user?.companyName }}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd><span class="pill">Verified at sign up</span></dd>
        </div>
      </dl>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { state, signOut } from '../store/auth'

const router = useRouter()
const user = computed(() => state.currentUser)

const initials = computed(() => {
  if (!user.value?.username) return ''
  return user.value.username.slice(0, 2).toUpperCase()
})

function handleSignOut() {
  signOut()
  router.push('/signin')
}
</script>

<style scoped>
.profile {
  min-height: 100vh;
  background: var(--paper-dim);
}

.profile__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.2rem 2rem;
  background: var(--paper);
  border-bottom: 1px solid var(--border);
}

.profile__main {
  max-width: 640px;
  margin: 3rem auto;
  padding: 0 1.5rem;
}

.profile__card {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  background: var(--paper);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 1.8rem;
  margin-bottom: 1.5rem;
}

.profile__avatar {
  width: 56px;
  height: 56px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-display);
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}

.profile__card h1 {
  font-size: 1.4rem;
}

.profile__company {
  color: var(--text-muted);
  margin-top: 0.2rem;
}

.profile__details {
  background: var(--paper);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 1.8rem;
  margin: 0;
}

.profile__details div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--border);
}

.profile__details div:last-child {
  border-bottom: none;
}

.profile__details dt {
  font-size: 0.85rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.profile__details dd {
  margin: 0;
  font-weight: 600;
}

.pill {
  background: rgba(47, 111, 99, 0.12);
  color: var(--teal);
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
}
</style>
