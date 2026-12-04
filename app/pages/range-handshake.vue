<template>
<main :class="pageData.fields.classes">
  <div style="background-color: var(--blue); width: 100%;">
    <div class="logo" style="padding: 20px 10px 10px 10px; max-width: 78rem; margin: auto;">
      <img src="/images/diu.png" alt="DIU Logo" style="max-width: 250px; filter: brightness(100);" />
    </div>
  </div>

    <template v-if="pageData.fields.header">
    <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
    </template>

  <div class="app-container">
    <div class="card">
      <div v-if="!submitted">
        <h2>Submit Your Feedback</h2>
        <!--<p class="subtitle">Session: <small>{{ sessionId }}</small></p>-->
        
        <div class="hp-container" aria-hidden="true">
          <input v-model="honeypot" type="text" tabindex="-1" autocomplete="off">
        </div>

        <textarea 
          v-model="userInput" 
          placeholder="Type your message here..." 
        ></textarea>
        
        <button :disabled="loading" @click="handleSubmit">
          {{ loading ? 'Logging...' : 'Submit Entry' }}
        </button>
      </div>

      <div v-else class="success-state">
        <h2>Thank You!</h2>
        <p>Your feedback has been logged, thanks!</p>
        <button @click="submitted = false">Send Another</button>
      </div>
    </div>
  </div>
</main>
</template>

<script setup>
definePageMeta({ layout: 'blank' })

const site = useSiteData()
const pageData = computed(() => site.page.value)

usePageSeo()

const userInput = ref('')
const loading = ref(false)
const honeypot = ref('')
const submitted = ref(false)
const sessionId = crypto.randomUUID()

async function logEvent (type, text = '') {
  try {
    await $fetch('/api/save-analytics', {
      method: 'POST',
      body: {
        eventType: type,
        sessionId,
        submittedText: text
      }
    })
  } catch (error) {
    const status = error?.response?.status ?? error?.statusCode ?? 'Network Error'
    console.error(`Analytics Error [${status}]:`, error.message)
  }
}

async function handleSubmit () {
  if (!userInput.value.trim()) return alert('Field cannot be empty.')

  loading.value = true
  await logEvent('Form Submit', userInput.value)

  loading.value = false
  submitted.value = true
  userInput.value = ''
}

onMounted(() => {
  logEvent('Page Load')
})
</script>

<style scoped>
/* Hidden from humans, tempting for bots */
.hp-container {
  position: absolute;
  left: -5000px;
  top: auto;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.app-container {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f4f7f6;
  padding: 20px;
  margin: auto;
  width: calc(100% - 40px);
}
.card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  width: 100%;
  max-width: 500px;
}
textarea {
  width: calc(100% - 24px);
  height: 150px;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-family: inherit;
  font-size: 16px; /* Prevents iOS zoom-on-focus */
  margin: 20px 0;
  resize: vertical;
}
button {
  width: 100%;
  padding: 14px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
button:disabled { background-color: #ccc; }
@media (max-width: 480px) {
  .card { padding: 20px; }
}
</style>