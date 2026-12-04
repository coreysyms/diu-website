<template>
  <section class="component signup-form lightblue" aria-labelledby="intake-form-title">
    <div class="row" v-if="fields.leadText">
      <BaseRichText class="richtext" :content="fields.leadText" />
    </div>

    <div id="signup">
      <div class="row">
        <h2 id="intake-form-title">Please fill out the following form. Fields marked with * are required.</h2>
        <form ref="form" class="signup_form" id="submission_form" aria-labelledby="intake-form-title" @submit.prevent="onSubmit" novalidate>
          <div v-if="formStatus" id="intake-form-status" class="form-status" role="alert" aria-atomic="true" tabindex="-1">{{ formStatus }}</div>
          <input type="hidden" name="recordType" value="012830000004SE4" />

          <fieldset>
            <legend>Tell us about yourself</legend>
            <div class="fieldset-fields">
          <div class="half">
            <label for="salutation">Salutation</label>
            <select id="salutation" name="salutation" autocomplete="honorific-prefix" v-model="formData.salutation">
              <option value="">None</option>
              <option value="Mr.">Mr.</option>
              <option value="Ms.">Ms.</option>
              <option value="Mrs.">Mrs.</option>
              <option value="Dr.">Dr.</option>
              <option value="Secretary">Secretary</option>
              <option value="The Honorable">The Honorable</option>
              <option value="Ambassador">Ambassador</option>
              <option value="Senator">Senator</option>
              <option value="Representative">Representative</option>
              <option value="Governor">Governor</option>
            </select>
          </div>

          <div class="half">
            <label for="first_name" class="is-required">First Name</label>
            <input id="first_name" name="first_name" autocomplete="given-name" :class="{ 'form-error': errors.first_name }" :aria-invalid="errors.first_name ? 'true' : 'false'" aria-describedby="first_name-error" v-model="formData.first_name" type="text" placeholder="First Name" maxlength="80" required />
            <span id="first_name-error" class="error-text" :class="{ 'is-visible': errors.first_name }">Please enter your first name</span>
          </div>

          <div class="half">
            <label for="last_name" class="is-required">Last Name</label>
            <input id="last_name" name="last_name" autocomplete="family-name" :class="{ 'form-error': errors.last_name }" :aria-invalid="errors.last_name ? 'true' : 'false'" aria-describedby="last_name-error" v-model="formData.last_name" type="text" placeholder="Last Name" maxlength="80" required />
            <span id="last_name-error" class="error-text" :class="{ 'is-visible': errors.last_name }">Please enter your last name</span>
          </div>

          <div class="half">
            <label for="email" class="is-required">Email Address</label>
            <input id="email" name="email" autocomplete="email" :class="{ 'form-error': errors.email }" :aria-invalid="errors.email ? 'true' : 'false'" aria-describedby="email-error" v-model="formData.email" type="email" placeholder="Email" maxlength="80" required />
            <span id="email-error" class="error-text" :class="{ 'is-visible': errors.email }">Please enter a valid email address</span>
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Tell us about your company</legend>
            <div class="fieldset-fields">
          <div class="half">
            <label for="company" class="is-required">Organization or Company Name</label>
            <input id="company" :class="{ 'form-error': errors.company }" :aria-invalid="errors.company ? 'true' : 'false'" aria-describedby="company-error" name="company" autocomplete="organization" v-model="formData.company" type="text" placeholder="Organization or Company Name" maxlength="80" required />
            <span id="company-error" class="error-text" :class="{ 'is-visible': errors.company }">Please enter your organization or company name</span>
          </div>

          <div class="half">
            <label for="url" class="is-required">Website</label>
            <input id="url" :class="{ 'form-error': errors.url }" :aria-invalid="errors.url ? 'true' : 'false'" aria-describedby="url-error" name="url" autocomplete="url" v-model="formData.url" type="url" placeholder="https://example.com" maxlength="255" required />
            <span id="url-error" class="error-text" :class="{ 'is-visible': errors.url }">Please enter a valid URL (https://example.com)</span>
          </div>

          <div class="half">
            <label for="street" class="is-required">Street Address</label>
            <input type="text" :class="{ 'form-error': errors.street }" :aria-invalid="errors.street ? 'true' : 'false'" aria-describedby="street-error" id="street" name="street" autocomplete="street-address" v-model="formData.street" placeholder="Company Street Address" maxlength="80" required />
            <span id="street-error" class="error-text" :class="{ 'is-visible': errors.street }">Please enter an address</span>
          </div>

          <div class="half">
            <label for="00N83000000X2qb">Does your company have a Unique Entity ID?</label>
            <input id="00N83000000X2qb" name="00N83000000X2qb" v-model="formData['00N83000000X2qb']" placeholder="Unique Entity ID" type="text" maxlength="255" />
          </div>

          <div class="forth">
            <label for="country" class="is-required">Country</label>
            
              <country-select :class="{ 'form-error': errors.country }" :aria-invalid="errors.country ? 'true' : 'false'" aria-describedby="country-error" v-model="formData.country" :country="formData.country" topCountry="US" id="country" name="country" autocomplete="country" maxlength="40" required />
            
            <span id="country-error" class="error-text" :class="{ 'is-visible': errors.country }">Please select a country</span>
          </div>

          <div class="forth">
            <label for="state" class="is-required">State / Region</label>
            
              <region-select :class="{ 'form-error': errors.state }" :aria-invalid="errors.state ? 'true' : 'false'" aria-describedby="state-error" v-model="formData.state" :country="formData.country" :region="formData.state" name="state" id="state" autocomplete="address-level1" placeholder="State / Region" maxlength="20" required />
            
            <span id="state-error" class="error-text" :class="{ 'is-visible': errors.state }">Please select a state / region</span>
          </div>

          <div class="forth">
            <label for="city" class="is-required">City</label>
            <input type="text" :class="{ 'form-error': errors.city }" :aria-invalid="errors.city ? 'true' : 'false'" aria-describedby="city-error" name="city" id="city" autocomplete="address-level2" v-model="formData.city" placeholder="City" maxlength="80" required />
            <span id="city-error" class="error-text" :class="{ 'is-visible': errors.city }">Please enter a city</span>
          </div>

          <div class="forth">
            <label for="zip" class="is-required">Postal Code</label>
            <input type="text" :class="{ 'form-error': errors.zip }" :aria-invalid="errors.zip ? 'true' : 'false'" aria-describedby="zip-error" name="zip" id="zip" autocomplete="postal-code" v-model="formData.zip" placeholder="Postal / Zip Code" maxlength="10" required />
            <span id="zip-error" class="error-text" :class="{ 'is-visible': errors.zip }">Please enter a postal code</span>
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Is your company a partially or wholly owned subsidiary of another company?</legend>
            <div class="fieldset-fields">
              <div class="half">
                <input type="radio" name="parent_company" id="parent_company_false" value="false" v-model="parentCompany" />
                <label for="parent_company_false">No</label><br />
                <input type="radio" name="parent_company" id="parent_company_true" value="true" v-model="parentCompany" />
                <label for="parent_company_true">Yes, partially or wholly owned.</label>
              </div>
            </div>
          </fieldset>

          <fieldset v-if="parentCompany === 'true'">
            <legend>Please tell us about your parent company</legend>
            <div class="fieldset-fields">
            <div class="half">
              <label for="parent_company_name">Parent Company Name</label>
              <input type="text" id="parent_company_name" name="parent_company_name" autocomplete="organization" v-model="formData.parent_company_name" placeholder="Name" maxlength="255" />
            </div>
            <div class="half">
              <label for="parent_company_street_address">Parent Company Street Address</label>
              <input type="text" id="parent_company_street_address" name="parent_company_street_address" autocomplete="street-address" v-model="formData.parent_company_street_address" placeholder="Street Address - Line 1" maxlength="255" />
            </div>
            </div>
          </fieldset>

          <div class="break"></div>

          <div class="half">
            <fieldset class="radio-card-group" :aria-invalid="errors.selectedTech ? 'true' : 'false'" aria-describedby="portfolio-error" tabindex="-1">
              <legend style="font-weight: 300; margin-bottom: 12px; padding-top: 0;" class="is-required">Which DIU portfolio most closely aligns with your company?</legend>
              
              <label class="radio-card">
                <input type="radio" name="00N83000000X2qX" value="Autonomous Warfare" v-model="formData['00N83000000X2qX']" />
                <div class="card-content">
                  <strong>Autonomous Warfare</strong><br/>Overwhelming the adversary with unmanned mass.
                </div>
              </label>

              <label class="radio-card">
                <input type="radio" name="00N83000000X2qX" value="Kill Web" v-model="formData['00N83000000X2qX']" />
                <div class="card-content">
                  <strong>Kill Web</strong><br/>Out-sensing and out-targeting the adversary through AI-integrated space architecture.
                </div>
              </label>

              <label class="radio-card">
                <input type="radio" name="00N83000000X2qX" value="10x" v-model="formData['00N83000000X2qX']" />
                <div class="card-content">
                  <strong>10x</strong><br/>Speed and radical cost reduction fielding solutions 10x faster and 10x cheaper.
                </div>
              </label>

               <label class="radio-card">
                  <input type="radio" name="00N83000000X2qX" value="AI" v-model="formData['00N83000000X2qX']" />
                  <div class="card-content">
                      <strong>AI</strong><br/>Weaving next-gen AI solutions into the core of every project.
                  </div>
              </label>

              <label class="radio-card">
                <input type="radio" name="00N83000000X2qX" value="Bridge" v-model="formData['00N83000000X2qX']" />
                <div class="card-content">
                  <strong>Bridge</strong><br/>Raising the probability of adoption by deepening transition.
                </div>
              </label>
            </fieldset>
            <span id="portfolio-error" class="error-text" :class="{ 'is-visible': errors.selectedTech }">Please select a portfolio</span>
          </div>


         <!--<div class="half">
            <label for="00N83000000X2qc" class="required">Which technology sub area most closely aligns with your company?</label>
            <select id="00N83000000X2qc" :class="{ 'form-error': errors.techSubArea }" name="00N83000000X2qc" v-model="formData['00N83000000X2qc']" required>
              <option value="">Choose a technology sub area</option>
              <option v-for="sub in subTechOptions" :key="sub" :value="sub">{{ sub }}</option>
            </select>
            <span class="error-text">Please select a technology sub area</span>
          </div>-->

          <div class="half">
            <label for="00N83000000X2qY" class="is-required">How mature is your technology on the TRL scale?</label>
            <select id="00N83000000X2qY" :class="{ 'form-error': errors.trl }" :aria-invalid="errors.trl ? 'true' : 'false'" aria-describedby="trl-error" name="00N83000000X2qY" v-model="formData['00N83000000X2qY']" required>
              <option value="" disabled>Choose a TRL level</option>
              <option v-for="n in 9" :key="n" :value="`TRL ${n}`">TRL {{ n }}</option>
            </select>
            <span id="trl-error" class="error-text" :class="{ 'is-visible': errors.trl }">Please select a TRL level</span>

            <div style="margin-top: 20px;"></div>
            <p class="trl-title"><strong>What is the Technology Readiness Level (TRL) Scale?</strong></p>
              <p><strong>TRL 1</strong> - Basic principles observed and reported.</p>
              <p><strong>TRL 9</strong> - Actual system "proven" through successful mission operations.</p>
          </div>

          <div class="full">
            <label for="00Ncr000001SjmQ" class="is-required">Tell us why you are reaching out today.</label>
            <p id="reason-hint" class="field-hint">300 characters maximum.</p>
            <textarea id="00Ncr000001SjmQ" :class="{ 'form-error': errors.reason }" :aria-invalid="errors.reason ? 'true' : 'false'" aria-describedby="reason-hint reason-error" name="00Ncr000001SjmQ" v-model="formData['00Ncr000001SjmQ']" maxlength="300" required style="width: 80%; margin-top: 10px; height: 200px;"></textarea>
            <span id="reason-error" class="error-text" :class="{ 'is-visible': errors.reason }">Please type a reason</span>
          </div>

          <div class="break"></div>

          <fieldset>
            <legend>I would like to stay up-to-date and receive the following types of email from DIU.</legend>
            <div class="fieldset-fields">
          <div class="half">
            <p id="email-prefs-hint" class="field-hint">Check all that apply.</p>
            <div>
              <input type="checkbox" id="newsletter" v-model="formData.newsletter" aria-describedby="email-prefs-hint" />
              <label for="newsletter">Quarterly Newsletter</label>
            </div>
            <div>
              <input type="checkbox" id="new_solications" v-model="formData.new_solications" aria-describedby="email-prefs-hint" />
              <label for="new_solications">New Solicitation Notifications</label>
            </div>
          </div>
            </div>
          </fieldset>

          <div class="break"></div>

          <div class="half">
            <label for="upload_file">Does your company have a pitchdeck you would like to upload?</label>
            <p id="file-hint" class="field-hint">PDF, PowerPoint, or Word. Maximum 5.0 MB.</p>
            <input type="file" :class="{ 'form-error': fileError }" :aria-invalid="fileError ? 'true' : 'false'" aria-describedby="file-hint file-error" ref="fileInput" id="upload_file" @change="onFileSelected" accept=".doc,.docx,.ppt,.pptx,.pdf" />
            <span id="file-error" class="error-text" :class="{ 'is-visible': fileError }">{{ fileError }}</span>
          </div>

          <div class="half">
            <label for="product_demo_video">Does your company have a product demo video?</label>
            <p id="video-hint" class="field-hint">YouTube URL only.</p>
            <input type="url" :class="{ 'form-error': errors.videoUrl }" :aria-invalid="errors.videoUrl ? 'true' : 'false'" aria-describedby="video-hint video-error" id="product_demo_video" name="00N83000000X2r1" v-model="formData['00N83000000X2r1']" placeholder="https://youtube.com/watch?v=123456" />
            <span id="video-error" class="error-text" :class="{ 'is-visible': errors.videoUrl }">Please enter a valid YouTube URL</span>
          </div>

          <div class="full">
            <button id="submitButton" type="submit" class="button" :disabled="isSubmitting">
              {{ isSubmitting ? 'Submitting...' : 'Connect With Us' }}
            </button>
            <div class="waitalert" v-if="isSubmitting">
              <div>
                <h3>Submitting</h3>
                <p>DO NOT close this window or hit the back button!</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>

.signup-form h2 {
    color: #020c0f;
    font-size: 1.35rem;
    line-height: 1.5;
    max-width: 46rem;
    margin-top: 1.25rem;
}

#submission_form > fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-width: 0;
    flex: 1 1 100%;
}

#submission_form legend {
    color: #020c0f;
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.4;
    padding: 0.75rem 1rem 0;
}

#submission_form .fieldset-fields {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    padding: 0;
}

#submission_form .form-status {
    flex: 1 1 100%;
    margin: 0.5rem 1rem 1rem;
    padding: 0.75rem 1rem;
    border: 2px solid #9b1c1c;
    background-color: #fff;
    color: #9b1c1c;
    font-weight: 700;
}

#submission_form .form-status:focus {
    outline: 3px solid #020c0f;
    outline-offset: 2px;
}

#submission_form label,
#submission_form legend {
    color: #020c0f;
}

#submission_form label.is-required::after,
#submission_form legend.is-required::after {
    content: "\00a0*";
    color: #020c0f;
}

#submission_form input:not([type="radio"]):not([type="checkbox"]):not([type="file"]),
#submission_form textarea,
#submission_form select {
    color: #020c0f;
    background-color: #fff;
    border: 1px solid #3e5158;
}

#submission_form input::placeholder,
#submission_form textarea::placeholder {
    color: #3e5158;
    opacity: 1;
}

#submission_form .form-error {
    border: 2px solid #9b1c1c;
}

#submission_form .field-hint {
    color: #020c0f;
    max-width: none;
    margin: 0.35rem 0 0;
    font-size: 0.95rem;
    line-height: 1.5;
}

#submission_form .error-text.is-visible {
    display: block;
    margin: 0.35rem 0 0;
    color: #9b1c1c;
    font-weight: 700;
}

#submission_form a:focus-visible,
#submission_form button:focus-visible,
#submission_form input:focus-visible,
#submission_form select:focus-visible,
#submission_form textarea:focus-visible {
    outline: 3px solid #020c0f;
    outline-offset: 2px;
}

.radio-card-group {
    border: none;
    margin: 0;
    padding: 0;
    min-width: 0;
}

.radio-card-group:focus {
    outline: 3px solid #020c0f;
    outline-offset: 2px;
}

.radio-card {
    display: flex;
    outline: solid 2px #3e5158;
    box-shadow: 0 0 2px 2px #ccc;
    border-radius: 2px;
    background-color: var(--white);
    margin-bottom: 10px;
}

.radio-card:focus-within {
    outline: 3px solid #020c0f;
    outline-offset: 2px;
}

@media (hover:hover) {
    .radio-card:hover {
        cursor: pointer;
    }
}

</style>

<script setup>
defineProps(['fields'])

const isSubmitting = ref(false)
const formStatus = ref('')
const isTrlOpen = ref(false)
const parentCompany = ref('false')
const selectedFile = ref(null)
const fileError = ref('')
const errors = ref({})
const formData = reactive({
  recordType: '012830000004SE4',
  salutation: '',
  first_name: '',
  last_name: '',
  email: '',
  company: '',
  url: '',
  street: '',
  city: '',
  state: '',
  zip: '',
  country: '',
  newsletter: true,
  new_solications: true,
  '00N83000000X2qX': 'Autonomous Warfare', // Tech Area
  //'00N83000000X2qc': '', // Sub Tech Area
  '00N83000000X2qY': '', // TRL Level
  '00Ncr000001SjmQ': '', // Reason
  '00N83000000X2r1': '', // Demo Video
  '00N83000000X2qb': '' // UEI
})/*,
subTechMap: {
  'Artificial Intelligence': ['Anomaly Detection', 'Computer Vision', 'Infrastructure', 'Operational Decision Support'],
  'Autonomy': ['Ground Autonomous Systems', 'Maritime Autonomous Systems', 'Uncrewed Aerial Systems (UAS)'],
  'Cyber and Telecom': ['Advanced Tactical Communications', 'Cyber Warfare Operations', 'RF Signal Detection'],
  'Emerging Technology': ['Advanced Semiconductors & Photonic ICs', 'Hypersonic Platforms', 'Quantum Sensing'],
  'Energy': ['Installation Resilience & Infrastructure', 'Operational Energy'],
  'Human Systems': ['Biotech (Therapeutics, Medical Devices)', 'Clinical and Battlefield Medicine'],
  'Space': ['Communications', 'Launch', 'Remote Sensing', 'Satellite Buses and Components']
}*/

/*subTechOptions() {
  const selected = formData['00N83000000X2qX'];
  return selected && subTechMap[selected] ? [...subTechMap[selected], 'Other'] : ['Other'];
}*/

const fileInput = ref(null)
const form = ref(null)

function focusFileInput () {
  nextTick(() => {
    if (fileInput.value) fileInput.value.focus()
  })
}

function onFileSelected (event) {
  fileError.value = ''
  const file = event.target.files[0]
  if (!file) {
    selectedFile.value = null
    return
  }

  const fileSizeInMB = file.size / 1024 / 1024
  const allowedTypes = [
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/pdf'
  ]

  if (fileSizeInMB > 5.0) {
    fileError.value = `File size (${fileSizeInMB.toFixed(1)}MB) exceeds maximum limit of 5.0MB`
    fileInput.value.value = ''
    selectedFile.value = null
    focusFileInput()
    return
  }

  if (!allowedTypes.includes(file.type)) {
    fileError.value = 'Invalid file type. Only PDF, WORD, and PPT are allowed.'
    fileInput.value.value = ''
    selectedFile.value = null
    focusFileInput()
    return
  }

  selectedFile.value = file
}

function validateForm () {
  errors.value = {}

  const isEmpty = (val) => !val || String(val).trim() === ''

  if (isEmpty(formData.first_name)) errors.value.first_name = true
  if (isEmpty(formData.last_name)) errors.value.last_name = true
  if (isEmpty(formData.company)) errors.value.company = true
  if (isEmpty(formData.street)) errors.value.street = true
  if (isEmpty(formData.city)) errors.value.city = true
  if (isEmpty(formData.state)) errors.value.state = true
  if (isEmpty(formData.zip)) errors.value.zip = true
  if (isEmpty(formData.country)) errors.value.country = true

  //if (isEmpty(formData['00N83000000X2qX'])) errors.value.selectedTech = true;
  //if (isEmpty(formData['00N83000000X2qc'])) errors.value.techSubArea = true;

  if (isEmpty(formData['00N83000000X2qX'])) errors.value.selectedTech = true

  if (isEmpty(formData['00N83000000X2qY'])) errors.value.trl = true
  if (isEmpty(formData['00Ncr000001SjmQ'])) errors.value.reason = true

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(formData.email)) {
    errors.value.email = true
  }

  if (formData.url) {
    if (!formData.url.startsWith('http://') && !formData.url.startsWith('https://')) {
      formData.url = `https://${formData.url}`
    }
  } else {
    errors.value.url = true
  }

  const isValid = Object.keys(errors.value).length === 0

  if (!isValid) {
    formStatus.value = 'Please correct the errors below.'
    nextTick(() => {
      const errorEl = form.value?.querySelector('[aria-invalid="true"]')
      if (errorEl) {
        errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
        errorEl.focus()
      }
    })
  } else {
    formStatus.value = ''
  }

  return isValid
}

async function onSubmit () {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true
  formStatus.value = 'Submitting. Do not close this window or use the back button.'
  const clientRecordId = crypto.randomUUID()

  try {
    const payload = {
      ID: clientRecordId,
      ...formData
    }

    if (selectedFile.value) {
      payload.docname = selectedFile.value.name
      payload.doctype = selectedFile.value.type
    }

    const responseData = await $fetch(
      'https://nafdxsfjl6.execute-api.us-gov-west-1.amazonaws.com/default/DIU_Intake_2',
      {
        method: 'POST',
        body: payload,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )

    const resData = typeof responseData === 'string'
      ? JSON.parse(responseData)
      : responseData

    if (resData.uploadUrl && selectedFile.value) {
      await $fetch(resData.uploadUrl, {
        method: 'PUT',
        body: selectedFile.value,
        headers: {
          'Content-Type': selectedFile.value.type || 'application/pdf'
        }
      })
    }

    window.location.href = '/thank-you-for-your-interest'
  } catch (error) {
    console.error('Submission Error:', error)
    const errData = error?.data
    formStatus.value = (errData && errData.details && errData.details[0]) || 'Failed to submit intake. Please try again.'
    isSubmitting.value = false
    nextTick(() => {
      const status = form.value?.querySelector('#intake-form-status')
      if (status) status.focus()
    })
  }
}
</script>