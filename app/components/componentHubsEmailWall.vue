<template>
    <section class="component signup-form lightblue">
        <div class="row" v-if="fields.leadText">
            <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
        </div>
        
        <div id="signup">
            <div class="row">
                <form action="https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST" ref="form" class="signup_form" id="signup_form" @submit="onSubmit">
                    <input type=hidden name="oid" value="00Dt00000004XMj">
                    <input id="00N83000000W1Gg" name="00N83000000W1Gg" type="hidden" value="1" />
                    <input type=hidden name="retURL" value="https://www.diu.mil/defense-innovation-onramp-hub-resource-guide">

                    <h6>Tell us about yourself</h6>
                    <div class="third">
                        <label for="first_name">First Name<span>*</span></label>
                        <input id="first_name" name="first_name" type="text" placeholder="First Name" required />
                    </div>
                    <div class="third">
                        <label for="last_name">Last Name<span>*</span></label>
                        <input id="last_name" name="last_name" type="text" placeholder="Last Name" required />
                    </div>

                    <div class="third">
                        <label for="email">Email Address<span>*</span></label>
                        <input id="email" name="email" type="email" placeholder="Email" required />
                    </div>

                    <div class="break"></div>
                    
                    <h6>Tell us about your company</h6>
                    <div class="third">
                        <label for="company">Your Company Name*</label>
                        <input type="text" name="company" id="company" placeholder="Enter Your Company Name" required />
                    </div>

                    <div class="third">
                        <label for="city">Your Company HQ City*</label>
                        <input type="text" name="city" id="city" placeholder="What U.S. city is your company located?" required />
                    </div>

                    <div class="third">
                        <label for="zip">Your Company HQ Zip Code*</label>
                        <input type="text" name="zip" id="zip" placeholder="U.S. zip code of your company" required />
                    </div>

                    <div class="full">
                        <p><button id="submitButton" type="submit" class="button">Get the Resource Guide</button></p>
                    </div>
                    
                </form>
            </div>
        </div>
    </section>
</template>

<script setup>
defineProps(['fields'])

useHead({
  script: [
    {
      src: 'https://www.google.com/recaptcha/api.js?render=6Lc6wbcZAAAAAF70tE3O9C4tII3Jomq_uqmJgrMx'
    }
  ]
})

const form = ref(null)

async function onSubmit (e) {
  e.preventDefault()

  const submitButton = document.getElementById('submitButton')
  submitButton.disabled = true

  grecaptcha.execute('6Lc6wbcZAAAAAF70tE3O9C4tII3Jomq_uqmJgrMx').then(function (token) {
    $fetch('https://np28v4azx2.execute-api.us-gov-west-1.amazonaws.com/isHumanAPI', {
      query: { token }
    }).catch(function (error) {
      console.log('CONTACT FORM ERROR')
      console.log(error)
      alert('Sorry, but, you appear to not be human, at least to Google anyway.')
    }).then(function (res) {
      console.log('CONTACT FORM OK TO SEND... SENDING')
      if (res.body && res.body.success === true && res.body.score >= 0.7) {
        document.getElementById('signup_form').submit()
      } else {
        alert('Sorry, Google thinks you are not human.')
      }
    })
  })
}
</script>