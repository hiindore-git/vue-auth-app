<template>
  <div class="auth-shell">
    <aside class="auth-shell__brand">
      <span class="brand-mark">
        <span class="brand-mark__glyph">R</span>
        Registry
      </span>

      <div class="brand-copy">
        <h1>Welcome back to the ledger.</h1>
        <p>Sign in to pick up right where your company profile left off.</p>
      </div>

      <div class="brand-ledger">
        <span>ENTRY&nbsp;&nbsp;002</span>
        <span>SIGN&nbsp;IN</span>
      </div>
    </aside>

    <section class="auth-shell__panel">
      <div class="auth-card">
        <div class="auth-card__header">
          <h2>Sign in</h2>
          <p>Enter your username and password to continue.</p>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="field">
            <label for="username">Username</label>
            <input id="username" v-model.trim="form.username" type="text" autocomplete="username" required />
          </div>

          <div class="field">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              autocomplete="current-password"
              required
            />
          </div>

          <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem">
            Sign in
          </button>
        </form>

        <p class="auth-card__switch">
          New here? <router-link to="/signup">Create a company account</router-link>
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { signIn } from '../store/auth'

const router = useRouter()

const form = reactive({
  username: '',
  password: ''
})

const errorMessage = ref('')

function handleSubmit() {
  errorMessage.value = ''
  try {
    signIn({ username: form.username, password: form.password })
    router.push('/profile')
  } catch (err) {
    errorMessage.value = err.message
  }
}
</script>
