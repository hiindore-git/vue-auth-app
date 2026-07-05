<template>
  <div class="captcha">
    <canvas ref="canvasEl" width="160" height="52" class="captcha__canvas" @click="refresh"></canvas>
    <button type="button" class="captcha__refresh" @click="refresh" aria-label="Get a new code">
      &#8635;
    </button>
    <input
      class="captcha__input"
      type="text"
      v-model="userInput"
      placeholder="Enter the code above"
      autocomplete="off"
      @input="emitValidity"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const emit = defineEmits(['update:valid'])

const canvasEl = ref(null)
const userInput = ref('')
const code = ref('')

function randomCode(length = 5) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }
  return result
}

function draw() {
  const canvas = canvasEl.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  const { width, height } = canvas

  ctx.clearRect(0, 0, width, height)

  // background
  ctx.fillStyle = '#f1ede4'
  ctx.fillRect(0, 0, width, height)

  // noise lines
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = `rgba(90, 80, 60, ${0.15 + Math.random() * 0.2})`
    ctx.beginPath()
    ctx.moveTo(Math.random() * width, Math.random() * height)
    ctx.lineTo(Math.random() * width, Math.random() * height)
    ctx.stroke()
  }

  // characters
  const chars = code.value.split('')
  const gap = width / (chars.length + 1)
  chars.forEach((char, i) => {
    ctx.save()
    const x = gap * (i + 1)
    const y = height / 2 + (Math.random() * 10 - 5)
    ctx.translate(x, y)
    ctx.rotate((Math.random() * 30 - 15) * (Math.PI / 180))
    ctx.font = 'bold 26px "Trebuchet MS", sans-serif'
    ctx.fillStyle = `hsl(${20 + Math.random() * 20}, 45%, 30%)`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(char, 0, 0)
    ctx.restore()
  })

  // noise dots
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(90, 80, 60, ${Math.random() * 0.3})`
    ctx.fillRect(Math.random() * width, Math.random() * height, 1.5, 1.5)
  }
}

function refresh() {
  code.value = randomCode()
  userInput.value = ''
  draw()
  emitValidity()
}

function emitValidity() {
  const isValid = userInput.value.trim().toUpperCase() === code.value
  emit('update:valid', isValid)
}

watch(userInput, emitValidity)

onMounted(() => {
  refresh()
})

defineExpose({ refresh })
</script>

<style scoped>
.captcha {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.captcha__canvas {
  border: 1px solid #d8d0bd;
  border-radius: 6px;
  cursor: pointer;
}

.captcha__refresh {
  border: 1px solid #d8d0bd;
  background: #fff;
  border-radius: 6px;
  width: 36px;
  height: 36px;
  font-size: 1.1rem;
  cursor: pointer;
  color: #6b5f45;
  flex: 0 0 auto;
}

.captcha__refresh:hover {
  background: #f1ede4;
}

.captcha__input {
  flex: 1 1 160px;
  padding: 0.6rem 0.75rem;
  border: 1px solid #d8d0bd;
  border-radius: 6px;
  font-size: 0.95rem;
}
</style>
