<template>
  <section class="component dod-submit-challenge lightblue">
    <div class="row">
      <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
    </div>

    <div class="row">
      <h5>Please fill out the following form in its entirety</h5>
    </div>

    <div class="row">
      <form ref="form" class="submission_form" id="submission_form" @submit.prevent="onSubmit" novalidate>
        <input type="hidden" name="recordType" :value="formData.recordType" />
        <input type="hidden" name="00Ncr000001tsTd" :value="formData['00Ncr000001tsTd']" />

        <h6>What is your affiliation</h6>
        <div class="full">
          <label>Please select an affiliation<span>*</span></label>
          <p>
          <label>
            <input type="radio" name="affiliation" value="Academic" v-model="formData.affiliation" />Academic
          </label>
          <label>
            <input type="radio" name="affiliation" value="Government/Military" v-model="formData.affiliation" />Government/Military
          </label>
          </p>
        </div>

        <div class="break"></div>

        <h6>Tell us about yourself</h6>
        <div class="third">
          <label for="salutation">Salutation</label>
          <select id="salutation" name="salutation" v-model="formData.salutation">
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

        <div class="third">
          <label for="first_name" class="required">First Name</label>
          <input id="first_name" name="first_name" :class="{ 'form-error': errors.first_name }" v-model="formData.first_name" type="text" placeholder="First Name" maxlength="80" required />
          <span class="error-text">Please enter your first name</span>
        </div>

        <div class="third">
          <label for="last_name" class="required">Last Name</label>
          <input id="last_name" name="last_name" :class="{ 'form-error': errors.last_name }" v-model="formData.last_name" type="text" placeholder="Last Name" maxlength="80" required />
          <span class="error-text">Please enter your last name</span>
        </div>

        <div class="half">
          <label for="email" class="required">Email Address</label>
          <input id="email" name="email" :class="{ 'form-error': errors.email }" v-model="formData.email" type="email" placeholder="Email" maxlength="80" required />
          <span class="error-text">Please enter a valid email address</span>
        </div>

        <div class="half">
          <label for="phone" class="required">Phone Number</label>
          <input id="phone" name="phone" :class="{ 'form-error': errors.phone }" v-model="formData.phone" type="tel" placeholder="XXX-XXX-XXXX" maxlength="20" required />
          <span class="error-text">Please enter a phone number</span>
        </div>

        <!-- Academic Role -->
        <div class="half" v-if="formData.affiliation === 'Academic'">
          <label for="00Ncr0000041hrp" class="required">What is your role at your academic institution?</label>
          <select id="00Ncr0000041hrp" name="00Ncr0000041hrp" :class="{ 'form-error': errors.academic_role }" v-model="formData['00Ncr0000041hrp']" required>
            <option value="" disabled>Select a role</option>
            <option value="Associate Dean">Associate Dean</option>
            <option value="Board">Board</option>
            <option value="Center Director">Center Director</option>
            <option value="Coordinator">Coordinator</option>
            <option value="Dean">Dean</option>
            <option value="Department Head">Department Head</option>
            <option value="Graduate Assistant">Graduate Assistant</option>
            <option value="Instructor">Instructor</option>
            <option value="Principal Investigator">Principal Investigator</option>
            <option value="Professor">Professor</option>
            <option value="Provost">Provost</option>
            <option value="Researcher">Researcher</option>
            <option value="Sponsored Program Officer">Sponsored Program Officer</option>
            <option value="Student">Student</option>
            <option value="VP Research">VP Research</option>
            <option value="Other">Other</option>
          </select>
          <span class="error-text">Please select an academic role</span>
        </div>

        <!-- Gov / Military Dept -->
        <div class="half" v-if="formData.affiliation === 'Government/Military'">
          <label for="00Ncr000001tsR0" class="required">Under which department or service do you serve?</label>
          <select id="00Ncr000001tsR0" name="00Ncr000001tsR0" :class="{ 'form-error': errors.gov_dept }" v-model="formData['00Ncr000001tsR0']" required>
            <option value="" disabled>Please Select a Department or Service</option>
            <option value="Air Force (USAF)">Air Force (USAF)</option>
            <option value="Army (USA)">Army (USA)</option>
            <option value="Coast Guard (USCG)">Coast Guard (USCG)</option>
            <option value="Department of Homeland Security (DHS)">Department of Homeland Security (DHS)</option>
            <option value="Intelligence Community (IC)">Intelligence Community (IC)</option>
            <option value="Marine Corps (USMC)">Marine Corps (USMC)</option>
            <option value="Navy (USN)">Navy (USN)</option>
            <option value="Office of the Secretary of War (OSW)">Office of the Secretary of War (OSW)</option>
            <option value="Space Force (USSF)">Space Force (USSF)</option>
            <option value="Other">Other</option>
          </select>
          <span class="error-text">Please select a department or service</span>
        </div>

        <!-- Other Dept -->
        <div class="half" v-if="formData.affiliation === 'Government/Military' && formData['00Ncr000001tsR0'] === 'Other'">
          <label for="00Ncr000001tsTN" class="required">Other Service / Department Name?</label>
          <input id="00Ncr000001tsTN" name="00Ncr000001tsTN" :class="{ 'form-error': errors.other_dept }" v-model="formData['00Ncr000001tsTN']" type="text" maxlength="255" required />
          <span class="error-text">Please enter department name</span>
        </div>

        <!-- Grade -->
        <div class="half" v-if="formData.affiliation === 'Government/Military' && formData['00Ncr000001tsR0'] && formData['00Ncr000001tsR0'] !== 'Other'">
          <label for="00Ncr000004iEUt" class="required">What is your grade?</label>
          <select id="00Ncr000004iEUt" name="00Ncr000004iEUt" :class="{ 'form-error': errors.grade }" v-model="formData['00Ncr000004iEUt']" required>
            <option value="" disabled>Please Select Grade</option>
            <option value="E-1">E-1</option>
            <option value="E-2">E-2</option>
            <option value="E-3">E-3</option>
            <option value="E-4">E-4</option>
            <option value="E-5">E-5</option>
            <option value="E-6">E-6</option>
            <option value="E-7">E-7</option>
            <option value="E-8">E-8</option>
            <option value="E-9">E-9</option>
            <option value="W-1">W-1</option>
            <option value="W-2">W-2</option>
            <option value="W-3">W-3</option>
            <option value="W-4">W-4</option>
            <option value="W-5">W-5</option>
            <option value="O-1">O-1</option>
            <option value="O-2">O-2</option>
            <option value="O-3">O-3</option>
            <option value="O-4">O-4</option>
            <option value="O-5">O-5</option>
            <option value="O-6">O-6</option>
            <option value="O-7">O-7</option>
            <option value="O-8">O-8</option>
            <option value="O-9">O-9</option>
            <option value="O-10">O-10</option>
            <option value="EX LEVEL I">EX LEVEL I</option>
            <option value="EX LEVEL II">EX LEVEL II</option>
            <option value="EX LEVEL III">EX LEVEL III</option>
            <option value="EX LEVEL IV">EX LEVEL IV</option>
            <option value="EX LEVEL V">EX LEVEL V</option>
            <option value="IPA">IPA</option>
            <option value="HQE">HQE</option>
            <option value="HQE-SE">HQE-SE</option>
            <option value="NH-1">NH-1</option>
            <option value="NH-2">NH-2</option>
            <option value="NH-3">NH-3</option>
            <option value="NH-4">NH-4</option>
            <option value="GS-1">GS-1</option>
            <option value="GS-2">GS-2</option>
            <option value="GS-3">GS-3</option>
            <option value="GS-4">GS-4</option>
            <option value="GS-5">GS-5</option>
            <option value="GS-6">GS-6</option>
            <option value="GS-7">GS-7</option>
            <option value="GS-8">GS-8</option>
            <option value="GS-9">GS-9</option>
            <option value="GS-10">GS-10</option>
            <option value="GS-11">GS-11</option>
            <option value="GS-12">GS-12</option>
            <option value="GS-13">GS-13</option>
            <option value="GS-14">GS-14</option>
            <option value="GS-15">GS-15</option>
            <option value="Contractor">Contractor</option>
          </select>
          <span class="error-text">Please Select Grade</span>
        </div>

        <div class="break"></div>

        <h6>Tell us about your organization</h6>
        <div class="half" v-if="formData.affiliation === 'Academic'">
          <label for="company" class="required">With which university are you affiliated?</label>
          <input type="text" id="company" name="company" :class="{ 'form-error': errors.company }" v-model="formData.company" placeholder="Enter University Name" maxlength="80" required />
          <span class="error-text">Please enter university name</span>
        </div>
        <div class="half" v-if="formData.affiliation === 'Academic'">&nbsp;</div>

        <div class="half" v-if="formData.affiliation === 'Government/Military'">
          <label for="company" class="required">What is your unit and division or equivalent?</label>
          <input type="text" id="company" name="company" :class="{ 'form-error': errors.company }" v-model="formData.company" placeholder="Enter Unit or Division" maxlength="80" required />
          <span class="error-text">Please enter unit and division</span>
        </div>

        <div class="half" v-if="formData.affiliation === 'Government/Military'">
          <label for="00Ncr000001tsTC" class="required">What installation are you located at?</label>
          <input type="text" id="00Ncr000001tsTC" name="00Ncr000001tsTC" :class="{ 'form-error': errors.installation }" v-model="formData['00Ncr000001tsTC']" placeholder="Enter Installation Name" maxlength="200" required />
          <span class="error-text">Please enter installation name</span>
        </div>

        <div class="half">
          <label for="street" class="required">
            {{ formData.affiliation === 'Academic' ? 'University' : 'Installation' }} Street Address
          </label>
          <input type="text" id="street" name="street" :class="{ 'form-error': errors.street }" v-model="formData.street" placeholder="Enter Street Address" maxlength="80" required />
          <span class="error-text">Please enter an address</span>
        </div>

        <div class="forth">
          <label for="state" class="required">State</label>
          <select id="state" name="state" :class="{ 'form-error': errors.state }" v-model="formData.state" required>
            <option value="" disabled>Select a State</option>
            <option value="AE">AE</option>
            <option value="AP">AP</option>
            <option value="AL">Alabama</option>
            <option value="AK">Alaska</option>
            <option value="AZ">Arizona</option>
            <option value="AR">Arkansas</option>
            <option value="CA">California</option>
            <option value="CO">Colorado</option>
            <option value="CT">Connecticut</option>
            <option value="DE">Delaware</option>
            <option value="DC">District Of Columbia</option>
            <option value="FL">Florida</option>
            <option value="GA">Georgia</option>
            <option value="HI">Hawaii</option>
            <option value="ID">Idaho</option>
            <option value="IL">Illinois</option>
            <option value="IN">Indiana</option>
            <option value="IA">Iowa</option>
            <option value="KS">Kansas</option>
            <option value="KY">Kentucky</option>
            <option value="LA">Louisiana</option>
            <option value="ME">Maine</option>
            <option value="MD">Maryland</option>
            <option value="MA">Massachusetts</option>
            <option value="MI">Michigan</option>
            <option value="MN">Minnesota</option>
            <option value="MS">Mississippi</option>
            <option value="MO">Missouri</option>
            <option value="MT">Montana</option>
            <option value="NE">Nebraska</option>
            <option value="NV">Nevada</option>
            <option value="NH">New Hampshire</option>
            <option value="NJ">New Jersey</option>
            <option value="NM">New Mexico</option>
            <option value="NY">New York</option>
            <option value="NC">North Carolina</option>
            <option value="ND">North Dakota</option>
            <option value="OH">Ohio</option>
            <option value="OK">Oklahoma</option>
            <option value="OR">Oregon</option>
            <option value="PA">Pennsylvania</option>
            <option value="RI">Rhode Island</option>
            <option value="SC">South Carolina</option>
            <option value="SD">South Dakota</option>
            <option value="TN">Tennessee</option>
            <option value="TX">Texas</option>
            <option value="UT">Utah</option>
            <option value="VT">Vermont</option>
            <option value="VA">Virginia</option>
            <option value="WA">Washington</option>
            <option value="WV">West Virginia</option>
            <option value="WI">Wisconsin</option>
            <option value="WY">Wyoming</option>
          </select>
          <span class="error-text">Please select a state</span>
        </div>

        <div class="forth">
          <label for="city" class="required">City</label>
          <input type="text" id="city" name="city" :class="{ 'form-error': errors.city }" v-model="formData.city" placeholder="City" maxlength="80" required />
          <span class="error-text">Please enter a city</span>
        </div>

        <div class="forth">
          <label for="zip" class="required">Postal Code</label>
          <input type="text" id="zip" name="zip" :class="{ 'form-error': errors.zip }" v-model="formData.zip" placeholder="Postal / Zip Code" maxlength="10" required />
          <span class="error-text">Please enter a postal code</span>
        </div>

        <div class="break"></div>

        <h6>Tell us about your problem</h6>
        <div class="half">
          <label for="00Ncr000001tsTT" class="required">
            What is your problem name?
          </label>
          <div>
            <small><ul><li>Please give your problem a name that can be used to refer to it in future conversations.</li></ul></small>
          </div>
          <input type="text" id="00Ncr000001tsTT" name="00Ncr000001tsTT" :class="{ 'form-error': errors.problem_name }" v-model="formData['00Ncr000001tsTT']" placeholder="Enter Problem Name" maxlength="80" required />
          <span class="error-text">Please enter a problem name</span>
        </div>

        <div class="full">
          <label for="00Ncr000001tsTU" class="required">
            What is your problem statement?
          </label>
          <div>
            <small>
              <ul>
                <li>A concise one sentence summary including the beneficiary, desired outcome, and pain point.</li>
                <li><em>Limit 255 characters</em></li>
              </ul>
            </small>
          </div>
          <input type="text" id="00Ncr000001tsTU" name="00Ncr000001tsTU" :class="{ 'form-error': errors.problem_statement }" v-model="formData['00Ncr000001tsTU']" placeholder="Enter Problem Statement" maxlength="200" required />
          <span class="error-text">Please enter a problem statement</span>
        </div>

        <div class="full">
          <label for="00Ncr000001tsTS" class="required">
            What is your problem description?
          </label>
          <div>
            <small><ul><li>Describe in as much detail as possible the problem statement written above. <em>Limit 5000 characters</em></li></ul></small>
          </div>
          <textarea id="00Ncr000001tsTS" name="00Ncr000001tsTS" :class="{ 'form-error': errors.problem_description }" v-model="formData['00Ncr000001tsTS']" rows="10" maxlength="5000" placeholder="Enter Problem Description" required></textarea>
          <span class="error-text">Please enter a problem description</span>
        </div>

        <div class="full">
          <label for="00Ncr000001tsSt" class="required">
            What is your desired solution?
          </label>
          <div><ul><li>
            <small>If you have a solution in mind please describe it here, if not please mark N/A. <em>Limit 5000 characters</em></small>
          </li></ul></div>
          <textarea id="00Ncr000001tsSt" name="00Ncr000001tsSt" :class="{ 'form-error': errors.desired_solution }" v-model="formData['00Ncr000001tsSt']" rows="10" maxlength="5000" placeholder="Enter Desired Solution" required></textarea>
          <span class="error-text">Please enter a desired solution</span>
        </div>

        <!--
        <div class="half">
            <fieldset class="radio-card-group">
              <legend class="visually-hidden">Which DIU portfolio most closely aligns with your company?<span style="color:red;">*</span></legend>
              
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
          </div>
          -->
<!--
        <div class="half">
          <label for="00N83000000X2qc" class="required">In which technology sub-area is your project?</label>
          <select id="00N83000000X2qc" name="00N83000000X2qc" :class="{ 'form-error': errors.tech_sub_area }" v-model="formData['00N83000000X2qc']" required>
            <option value="" disabled>Choose a technology sub area</option>
            <option v-for="sub in subTechOptions" :key="sub" :value="sub">{{ sub }}</option>
          </select>
          <span class="error-text">Please select a technology sub area</span>
        </div>
-->
        <div class="full">
          <label class="required">What are your requested skill sets?</label>
          <div><ul><li><small>Limit selection to 3 skills</small></li></ul></div>
          <div style="display:grid; grid-template-columns: 1fr 1fr 1fr 1fr;" class="checkbox_group" :class="{ 'form-error': errors.skills }">
            <div v-for="(skill, index) in skillOptions" :key="index">
              <input type="checkbox" :id="`skill_${index}`" :value="skill" v-model="selectedSkills" @change="onSkillChange" />
              <label :for="`skill_${index}`">{{ skill }}</label>
            </div>
          </div>
          <span class="error-text" v-if="errors.skills">Please select 1 to 3 skill sets</span>
        </div>

        <div class="half">
          <h6>Additional information may be provided in an attachment<br /><small>(PDF, PPT and WORD only, max size 5.0mb)</small></h6>
          <input type="file" ref="fileInput" id="upload_file" :class="{ 'form-error': fileError }" @change="onFileSelected" accept=".doc,.docx,.ppt,.pptx,.pdf" />
          <span class="error-text" v-if="fileError">{{ fileError }}</span>
        </div>

        <div class="break"></div>

        <h6>I would like to stay up-to-date and receive the following types of email from DIU.</h6>
        <div class="half">
          <h6>&check; Check all that apply</h6>
          <div>
            <input type="checkbox" id="newsletter" v-model="formData.newsletter" />
            <label for="newsletter">Quarterly Newsletter</label>
          </div>
          <div>
            <input type="checkbox" id="new_solications" v-model="formData.new_solications" />
            <label for="new_solications">New Solicitation Notifications</label>
          </div>
        </div>

        <div class="full">
          <button id="submitButton" type="submit" class="button" :disabled="isSubmitting">
            {{ isSubmitting ? 'Submitting...' : 'Submit Challenge' }}
          </button>
          <div class="waitalert" v-if="isSubmitting">
            <div>
              <h3>Submitting</h3>
              <p>DO NOT close this window or hit the back button!</p>
              <p>This will take a moment</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>

.required::after {
  content: '*';
  color: red;
  position: absolute;
}
.checkbox_group > div {
  display: flex;
  align-items: baseline;
  margin: auto auto auto 0;
}


.radio-card-group {
    border: none;
}

.radio-card {
    display: flex;
    outline: solid 2px #808080;
    box-shadow: 0 0 2px 2px #ccc;
    border-radius: 2px;
    background-color: var(--white);
    margin-bottom: 10px;
}

@media screen and (max-width:700px) {
  .checkbox_group {
    grid-template-columns: 1fr !important;
    margin: 0;
    padding: 0 !important;
  }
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
const selectedFile = ref(null)
const fileError = ref('')
const errors = ref({})
const selectedSkills = ref([])
const formData = reactive({
  recordType: '012cr000004U3B3',
  '00Ncr000001tsTd': '1',
  affiliation: 'Academic',
  salutation: '',
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  '00Ncr0000041hrp': '',
  '00Ncr000001tsR0': '',
  '00Ncr000001tsTN': '',
  '00Ncr000004iEUt': '',
  company: '',
  '00Ncr000001tsTC': '',
  street: '',
  state: '',
  city: '',
  zip: '',
  '00Ncr000001tsTT': '',
  '00Ncr000001tsTU': '',
  '00Ncr000001tsTS': '',
  '00Ncr000001tsSt': '',
  newsletter: true,
  new_solications: true
})
const skillOptions = [
  'Additive Manufacturing', 'Advanced Sensing', 'Aerospace Engineering', 'AI/Machine Learning',
  'Augmented Reality/Virtual Reality', 'Biological Sciences/Engineering', 'Chemical Sciences/Engineering',
  'Civil Engineering', 'Cognitive Neuroscience', 'Communications and Networking Technologies',
  'Computer Engineering', 'Computer Science', 'Cybersecurity', 'Data Science', 'Electrical Engineering',
  'Environmental Sciences', 'Finance', 'Gaming', 'Geographic Information System (GIS)', 'Graphic Design',
  'Human Factors Engineering and Human Systems Integration', 'Industrial Engineering', 'Intelligence Analysis',
  'Kinesiology', 'Marketing/Social Media Strategy', 'Market Research', 'Material Science/Material Engineering',
  'Mathematics', 'Mechanical Engineering', 'Modeling and Simulation', 'Natural Language Processing',
  'Physics', 'Policy/Legal Research', 'Public Health', 'Research', 'Robotics', 'Signals Processing',
  'Social Sciences/Psychology', 'Statistics', 'Strategic Management', 'UI/UX Design',
  'Rapid Prototyping/Additive Manufacturing', 'Other'
]

const fileInput = ref(null)
const form = ref(null)

function getUUID () {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

function onSkillChange () {
  if (selectedSkills.value.length > 3) {
    alert('You can select a maximum of 3 skill sets.')
    selectedSkills.value.pop()
  }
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
    return
  }

  if (!allowedTypes.includes(file.type)) {
    fileError.value = 'Invalid file type. Only PDF, WORD, and PPT are allowed.'
    fileInput.value.value = ''
    selectedFile.value = null
    return
  }

  selectedFile.value = file
}

function validateForm () {
  errors.value = {}
  const isEmpty = (val) => !val || String(val).trim() === ''

  if (isEmpty(formData.first_name)) errors.value.first_name = true
  if (isEmpty(formData.last_name)) errors.value.last_name = true
  if (isEmpty(formData.phone)) errors.value.phone = true
  if (isEmpty(formData.company)) errors.value.company = true
  if (isEmpty(formData.street)) errors.value.street = true
  if (isEmpty(formData.city)) errors.value.city = true
  if (isEmpty(formData.state)) errors.value.state = true
  if (isEmpty(formData.zip)) errors.value.zip = true

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(formData.email)) {
    errors.value.email = true
  }

  if (formData.affiliation === 'Academic') {
    if (isEmpty(formData['00Ncr0000041hrp'])) errors.value.academic_role = true
  } else if (formData.affiliation === 'Government/Military') {
    if (isEmpty(formData['00Ncr000001tsR0'])) errors.value.gov_dept = true
    if (isEmpty(formData['00Ncr000001tsTC'])) errors.value.installation = true

    if (formData['00Ncr000001tsR0'] === 'Other') {
      if (isEmpty(formData['00Ncr000001tsTN'])) errors.value.other_dept = true
    } else {
      if (isEmpty(formData['00Ncr000004iEUt'])) errors.value.grade = true
    }
  }

  if (isEmpty(formData['00Ncr000001tsTT'])) errors.value.problem_name = true
  if (isEmpty(formData['00Ncr000001tsTU'])) errors.value.problem_statement = true
  if (isEmpty(formData['00Ncr000001tsTS'])) errors.value.problem_description = true
  if (isEmpty(formData['00Ncr000001tsSt'])) errors.value.desired_solution = true

  if (selectedSkills.value.length === 0 || selectedSkills.value.length > 3) {
    errors.value.skills = true
  }

  const isValid = Object.keys(errors.value).length === 0

  if (!isValid) {
    console.warn('[Form Validation Failed] Missing required fields:', Object.keys(errors.value))
    nextTick(() => {
      const errorEl = form.value?.querySelector('.form-error')
      if (errorEl) {
        errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    })
  }

  return isValid
}

async function onSubmit () {
  if (!validateForm()) return

  isSubmitting.value = true
  const clientRecordId = getUUID()

  try {
    const payload = {
      ID: clientRecordId,
      ...formData,
      '00Ncr000001tsTa': selectedSkills.value.join(';')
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
        headers: { 'Content-Type': 'application/json' }
      }
    )

    const resData = typeof responseData === 'string' ? JSON.parse(responseData) : responseData

    if (resData.uploadUrl && selectedFile.value) {
      await $fetch(resData.uploadUrl, {
        method: 'PUT',
        body: selectedFile.value,
        headers: { 'Content-Type': selectedFile.value.type || 'application/pdf' }
      })
    }

    window.location.href = '/thank-you-for-your-interest-dod'
  } catch (error) {
    console.error('Submission Error:', error)
    alert(error?.data?.details?.[0] || 'Failed to submit challenge information. Please try again.')
    isSubmitting.value = false
  }
}
</script>