<template>
  <div class="auth-shell">
    <aside class="auth-shell__brand">
      <span class="brand-mark">
        <span class="brand-mark__glyph">R</span>
        Registry
      </span>

      <div class="brand-copy">
        <h1>Register your company in the ledger.</h1>
        <p>Create an account with your username and company name to get started.</p>
      </div>

      <div class="brand-ledger">
        <span>ENTRY&nbsp;&nbsp;001</span>
        <span>SIGN&nbsp;UP</span>
      </div>
    </aside>

    <section class="auth-shell__panel">
      <div class="auth-card">
        <div class="auth-card__header">
          <h2>Create your account</h2>
          <p>Fill in the details below to register.</p>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="field">
            <label for="username">Username</label>
            <input id="username" v-model.trim="form.username" type="text" autocomplete="username" required />
          </div>

          <div class="field">
            <label for="companyName">Company name</label>
            <input
              id="companyName"
              v-model.trim="form.companyName"
              type="text"
              autocomplete="organization"
              required
            />
          </div>

          <div class="field">
            <label for="password">Password</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              autocomplete="new-password"
              minlength="6"
              required
            />
          </div>

          <div class="field">
            <label>Security check</label>
            <Captcha @update:valid="(v) => (captchaValid = v)" />
          </div>

          <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
          <p v-if="!captchaValid && attempted" class="error-text">
            The code entered doesn't match. Try the refresh button for a new one.
          </p>

          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem">
            Create account
          </button>
        </form>

        <p class="auth-card__switch">
          Already registered? <router-link to="/signin">Sign in</router-link>
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import Captcha from '../components/Captcha.vue'
import { signUp } from '../store/auth'

const router = useRouter()

const form = reactive({
  username: '',
  companyName: '',
  password: ''
})

const captchaValid = ref(false)
const attempted = ref(false)
const errorMessage = ref('')

function handleSubmit() {
  errorMessage.value = ''
  attempted.value = true

  if (!captchaValid.value) {
    return
  }

  try {
    signUp({
      username: form.username,
      companyName: form.companyName,
      password: form.password
    })
    router.push('/profile')
  } catch (err) {
    errorMessage.value = err.message
  }
}
</script>
