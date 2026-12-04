<template>
    <div class="component contact-us-form" style="width: 100%;">
      <div class="row">
        <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
      </div>
    <section class="lightblue" aria-labelledby="contact-form-title">
        <div class="row">
            <h2 id="contact-form-title">Please fill out the following form. Fields marked with * are required.</h2>
        </div>

        <div class="row">
            <form ref="form" class="submission_form" id="submission_form" aria-labelledby="contact-form-title" @submit="onSubmit">
            <div id="contact-form-status" class="form-status" role="alert" aria-atomic="true" tabindex="-1"></div>
            <input v-if="$route.query.interest" type="hidden" name="aoi_interest" v-model="aoiHelp" />
            <fieldset>
            <legend>Tell us about yourself</legend>
            <div class="fieldset-fields">
            <div class="third">
                <label for="first_name" class="is-required">Your First Name</label>
                <input type="text" name="first_name" id="first_name" autocomplete="given-name" placeholder="Enter First Name" required />
            </div>
            <div class="third">
                <label for="last_name" class="is-required">Your Last Name</label>
                <input type="text" name="last_name" id="last_name" autocomplete="family-name" placeholder="Enter Last Name" required />
            </div>

            <div class="third">
                <label for="email" class="is-required">Your Email Address</label>
                <input type="email" name="email" id="email" autocomplete="email" placeholder="Enter Email Address" required />
            </div>
            </div>
            </fieldset>

            <fieldset>
            <legend>Tell us about your organization</legend>
            <div class="fieldset-fields">
            <div class="half">
                <label for="organization_type" class="is-required">Your Organization Type</label>
                <select id="organization_type" name="organization_type" required v-model="selectedOrg">
                    <option value="" disabled selected>Please select your organization</option>
                    <option value="Government - Non-DoD">Government - Non-DoW</option>
                    <option value="Government - Army">Government - Army</option>
                    <option value="Government - Navy">Government - Navy</option>
                    <option value="Government - Air Force">Government - Air Force</option>
                    <option value="Government - Marine Corps">Government - Marine Corps</option>
                    <option value="Government - Combatant Command">Government - Combatant Command</option>
                    <option value="Government - Space Force">Government - Space Force</option>
                    <option value="Other U.S. Government">Other U.S. Government</option>
                    <option value="International Government Organization">International Government Organization</option>
                    <option value="Academia">Student or University</option>
                    <option value="Business">Business</option>
                    <option value="Media">Media</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div class="half">
                <label for="organization" class="is-required">Your Organization Name</label>
                <input type="text" name="organization" id="organization" autocomplete="organization" placeholder="Enter Your Organization Name" required />
            </div>

            <div class="full" v-if="selectedOrg === 'Business'">
                <p class="company-note">If you are a company that is interested in working with DIU, <nuxt-link to="/work-with-us/company-interest">fill out the company interest form</nuxt-link>.</p>
            </div>
            </div>
            </fieldset>

            <div class="break"><hr/></div>

            <fieldset>
            <legend>How we can help</legend>
            <div class="fieldset-fields">
            <div class="half">
                <label for="subject" class="is-required">What can we help you with?</label>
                <select id="subject" name="subject" required v-model="preselectsubject">
                    <option value="" disabled>Please select from these options</option>
                    <option value="DoD/Government Partnerships" v-if="selectedOrg !== 'Other' && selectedOrg !== 'Business'">DoW/Government Partnerships</option>
                    <!--
                    <option value="DIU for Commercial Companies - AI and Machine Learning" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - AI and Machine Learning</option>
                    <option value="DIU for Commercial Companies - Emerging Technology" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - Emerging Technology</option>
                    <option value="DIU for Commercial Companies - Energy" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - Energy</option>
                    <option value="DIU for Commercial Companies - Autonomy" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - Autonomy</option>
                    <option value="DIU for Commercial Companies - Cyber and Telecom" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - Cyber and Telecom</option>
                    <option value="DIU for Commercial Companies - Human Systems" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - Human Systems</option>
                    <option value="DIU for Commercial Companies - Space" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - Space</option>
                    <option value="DIU for Commercial Companies - Other" v-if="selectedOrg !== 'Other'">DIU for Commercial Companies - Other</option>
                    
                    <option value="BlueUAS">I have questions about the BlueUAS Program</option>
                    -->
                    <option value="Commercial Solutions Catalog Inquiry">Commercial Solutions Catalog Inquiry</option>
                    <!--<option value="Joint Mission Accelerator Directorate (JMAD)">Joint Mission Accelerator Directorate (JMAD)</option>-->
                    <!--<option value="Replicator">Replicator</option>--->
                    <option value="DIU Solicitations" v-if="selectedOrg !== 'Other'">DIU Solicitations</option>
                    <!-- <option value="Defense Innovation OnRamp Hubs">Defense Innovation OnRamp Hubs</option> -->
                    <option value="Academia">I'm interested in student/university programming</option>
                    <option value="Media Request">Media Request</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div class="break"></div>

            <div class="full">
                <label for="message" class="is-required">Tell us more about yourself, your organization, and how we can help.</label>
                <textarea name="message" id="message" rows="10" placeholder="Type your message here." required maxlength="800" aria-describedby="message-hint message-error" v-model="aoiHelp"></textarea>
                <p id="message-hint" class="field-hint">800 character limit. No URLs or email addresses.</p>
                <p id="message-error" class="field-error"></p>
            </div>
            
            <div class="full">
                <p><button id="submitButton" type="submit" class="button contact">Send Us A Message</button></p>
            </div>
            </div>
            </fieldset>
            </form>
        </div>
        </section>
    </div>
</template>

<style scoped>
.contact-us-form h2 {
    color: #020c0f;
    font-size: 1.35rem;
    line-height: 1.5;
    max-width: 46rem;
    margin-top: 1.25rem;
}

#submission_form fieldset {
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
    padding: 0;
}

#submission_form .form-status:not(:empty) {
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

#submission_form label {
    color: #020c0f;
}

#submission_form label.is-required::after {
    content: "\00a0*";
    color: #020c0f;
}

#submission_form input,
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

#submission_form textarea.has-error {
    border: 2px solid #9b1c1c;
}

#submission_form .field-hint,
#submission_form .field-error,
#submission_form .company-note {
    color: #020c0f;
    max-width: none;
}

#submission_form .field-hint {
    margin: 0.35rem 0 0;
    font-size: 0.95rem;
    line-height: 1.5;
}

#submission_form .field-error:not(:empty) {
    margin: 0.35rem 0 0;
    color: #9b1c1c;
    font-weight: 700;
}

#submission_form .company-note {
    margin-top: 26px;
    border-left: solid 3px #0d66bb;
    padding-left: 10px;
}

#submission_form a {
    color: #0d66bb;
    text-decoration: underline;
    text-underline-offset: 0.15em;
}

#submission_form button.contact::after,
#submission_form button.contact:disabled::after {
    content: none;
}

#submission_form a:focus-visible,
#submission_form button:focus-visible,
#submission_form input:focus-visible,
#submission_form select:focus-visible,
#submission_form textarea:focus-visible {
    outline: 3px solid #020c0f;
    outline-offset: 2px;
}
</style>

<script setup>
defineProps(['fields'])

const route = useRoute()
const { searchbysys } = useSiteData()

useHead({
  script: [
    {
      src: 'https://www.google.com/recaptcha/api.js?render=6Lc6wbcZAAAAAF70tE3O9C4tII3Jomq_uqmJgrMx'
    }
  ]
})

function preselectOrg () {
  if (route.query.help && route.query.interest) {
    return 'Business'
  }
  return ''
}

function preselect () {
  if (route.query.help && route.query.interest) {
    return 'DIU Solicitations'
  }

  if (route.query.interest && route.query.interest === 'academia') {
    return 'Academia'
  }

  if (route.query.interest && route.query.interest === 'dod') {
    return 'DoD/Government Partnerships'
  }

  if (route.query.interest && route.query.interest === 'onramp-hubs') {
    return 'Defense Innovation OnRamp Hubs'
  }
}

const selectedOrg = ref(preselectOrg())
const preselectsubject = ref(route.query.interest ? preselect() : '')

const aoiHelp = computed(() => {
  if (route.query.help && route.query.interest) {
    const aoi = searchbysys(route.query.interest)[0]
    return `Requesting assistance with ${aoi.number} - ${aoi.u_aoi_title}`
  }
  return ''
})

const form = ref(null)

async function onSubmit (e) {
  e.preventDefault()

  const submitButton = document.getElementById('submitButton')
  const theForm = form.value
  const status = document.getElementById('contact-form-status')
  const messageField = document.getElementById('message')
  const messageError = document.getElementById('message-error')

  const setSubmitting = function (isSubmitting) {
    submitButton.disabled = isSubmitting
    submitButton.textContent = isSubmitting ? 'Sending Us A Message...' : 'Send Us A Message'
  }
  const showStatus = function (text) {
    status.textContent = text
    status.focus()
  }

  messageError.textContent = ''
  messageField.classList.remove('has-error')
  messageField.removeAttribute('aria-invalid')
  status.textContent = ''
  setSubmitting(true)
  status.textContent = 'Sending your message.'

  grecaptcha.execute('6Lc6wbcZAAAAAF70tE3O9C4tII3Jomq_uqmJgrMx').then(function (token) {
    $fetch('https://np28v4azx2.execute-api.us-gov-west-1.amazonaws.com/isHumanAPI', {
      query: { token }
    }).catch(function (error) {
      console.log('CONTACT FORM ERROR')
      console.log(error)
      setSubmitting(false)
      showStatus('Sorry, we could not verify this submission. Please try again.')
    }).then(function (res) {
      if (!res || !res.body || res.body.success !== true || res.body.score < 0.7) {
        if (submitButton.disabled) {
          setSubmitting(false)
          showStatus('Sorry, we could not verify this submission. Please try again.')
        }
        return
      }

      console.log('CONTACT FORM OK TO SEND... SENDING')
      const formData = new FormData(theForm)
      const data = {}
      for (const [key, val] of formData.entries()) {
        Object.assign(data, { [key]: val })
      }

      const urlMatch = data.message.match(/(www\.|\S+?\.[a-zA-Z])\w+/gim)
      if (urlMatch) {
        setSubmitting(false)
        status.textContent = ''
        messageError.textContent = 'URLs are not allowed in the message. Remove any web addresses and try again.'
        messageField.classList.add('has-error')
        messageField.setAttribute('aria-invalid', 'true')
        messageField.focus()
        return
      }

      $fetch.raw('https://cmv9v2brrl.execute-api.us-gov-west-1.amazonaws.com/DIUProdEmailAPIStage', {
        query: {
          first_name: (data.first_name || 'first name not captured'),
          last_name: (data.last_name || 'last name not captured'),
          email: (data.email || 'email not captured'),
          organization: (data.organization || 'org not captured'),
          organization_type: (data.organization_type || 'org type not captured'),
          subject: (data.subject || 'subject not captured'),
          message: (data.message || 'message not captured'),
          aoi_interest: (data.aoi_interest || 'none')
        }
      }).catch(function (error) {
        console.log(error)
        setSubmitting(false)
        showStatus('Something went wrong. Please try sending again.')
      }).then(function (sendRes) {
        if (sendRes && sendRes.status === 200) window.location.href = '/thank-you-for-contacting-us'
        else if (submitButton.disabled) {
          setSubmitting(false)
          showStatus('Something went wrong. Please try sending again.')
        }
        console.log(sendRes)
      })
    })
  }).catch(function () {
    setSubmitting(false)
    showStatus('Sorry, we could not verify this submission. Please try again.')
  })
}
</script>