<template>
  <div class="page_wrapper">
  <div class="left_side">
    <div class="left_side_sticky">
    <img src="https://www.diu.mil/images/diu.png" alt="DIU Logo" />
      <h1>Welcome to DIU!</h1>
      <p>We are excited to have you as part of the team. To get started please fill out the form, if you have any quesitons please <a href="mailto:hr@diu.mil">email Human Capital</a>.</p>
    </div>
  </div>

  <div class="formbold-main-wrapper">
  <!-- Author: FormBold Team -->
  <!-- Learn More: https://formbold.com -->
  <div class="formbold-form-wrapper">

    <div class="formbold-form-title">
      <h2 class="">DIU HR Personal Information Sheet</h2>
      <p>
        Please fill out the below form to your best and complete knowledge.<br/>
        This form is for <strong>{{ user?.email }}</strong>
      </p>
    </div>

    <div class="formbold-form-title">
      <hr/>
      <h4>Upload your forms &mdash;</h4>
      <p><strong><u>Important -</u></strong> If you have not completed your forms or your trainings, please do so <strong><u>first</u></strong> to submit <strong><u>with</u></strong> your information below.</p>
      
      <div class="uploadBox">
        <label for="Cert_Cyber_Training" class="formbold-form-label">Upload Cyber Awareness Training Certificate (PDF, JPG, PNG)</label>
        <input type="file" name="Cert_Cyber_Training" id="Cert_Cyber_Training" accept=".pdf, .PDF, .jpg, .JPG, .jpeg, .JPEG, .png, .PNG" class="form-file">
        <div class="status"></div>
      </div>
      
      <div class="uploadBox">
        <label for="Cert_Telework" class="formbold-form-label">Upload Telework Training Certificate (PDF, JPG, PNG)</label>
        <input type="file" name="Cert_Telework" id="Cert_Telework" accept=".pdf, .PDF, .jpg, .JPG, .jpeg, .JPEG, .png, .PNG" class="form-file">
        <div class="status"></div>
      </div>

      <div class="uploadBox">
        <label for="Form_DD2875" class="formbold-form-label">Upload Form DD2875 (PDF)</label>
        <input type="file" name="Form_DD2875" id="Form_DD2875" accept=".pdf, .PDF" class="form-file">
        <div class="status"></div>
      </div>

      <div class="uploadBox">
        <label for="Form_DIU_Non_Disclosure_Agreement" class="formbold-form-label">Upload DIU Non Disclosure Agreement (PDF)</label>
        <input type="file" name="Form_DIU_Non_Disclosure_Agreement" id="Form_DIU_Non_Disclosure_Agreement" accept=".pdf, .PDF" class="form-file">
        <div class="status"></div>
      </div>
    </div>
  
    <form @submit.prevent="submit" ref="form" id="pii-form">
      <input type="hidden" name="u_personal_email" id="u_personal_email" :value="user?.email" />
      <input type="hidden" id="sys_id" name="sys_id" :value="user?.sys_id" />

      <div class="formbold-form-title">
        <hr/>
        <h4>Please complete your profile &mdash;</h4>
      </div>

      <div class="formbold-input-flex">
        <p>Personal Information &mdash;</p>
      </div>

      <div class="formbold-mb-3">
          <label for="u_candidate_name" class="formbold-form-label">
            Full Legal Name:
          </label>
          <input
            type="text"
            name="u_candidate_name"
            id="u_candidate_name"
            class="formbold-form-input"
            placeholder="First Middle Last"
            :value="user?.full_name"
          />
      </div>

      <div class="formbold-input-flex">
        <div>
          <label for="u_dob" class="formbold-form-label">Date of Birth (required):</label>
          <input
            type="date"
            name="u_dob"
            id="u_dob"
            class="formbold-form-input"
            placeholder="mm/dd/yyyy"
            required
          />
          </div>
           <div>
          <label for="u_place_of_birth" class="formbold-form-label">Place of Birth (required):</label>
          <input
            type="text"
            name="u_place_of_birth"
            id="u_place_of_birth"
            class="formbold-form-input"
            placeholder="City, State, Country"
            required
          />
          </div>
      </div>
      
      <div class="formbold-input-flex">
         <div>
          <label for="u_ssn1" class="formbold-form-label">SSN (required):</label>
          <input
            type="text"
            name="u_ssn1"
            id="u_ssn1"
            class="formbold-form-input"
            placeholder="xxx-xx-xxxx"
            maxlength="11"
            required
          />
        </div>
        
        <div>
          <label for="u_personal_phone" class="formbold-form-label">Personal Phone Number:</label>
          <input
            type="text"
            name="u_personal_phone"
            id="u_personal_phone"
            class="formbold-form-input"
            placeholder="xxx-xxx-xxxx"
            maxlength="14"
          />
        </div>
      </div>

      <div class="formbold-input-flex">
         <div>
          <label for="u_computer_type" class="formbold-form-label">Computer Preference</label>
          <select name="u_computer_type" id="u_computer_type" class="formbold-form-select">
            <option value="Apple Macbook" selected>Apple Macbook</option>
            <option value="Dell Windows">Dell Windows</option>
          </select>
        </div>
      </div>

      <hr/>

      <div class="formbold-input-flex">
        <p>Permanent Resident Address &mdash;</p>
      </div>

       <div class="form-checkbox-row" style="margin-bottom: 36px;">
        <div>
          <input
            type="checkbox"
            name="u_permanent_resident_address_unknown"
            id="u_permanent_resident_address_unknown"
            class="formbold-input-checkbox"
            value="1"
          />
          <label for="u_permanent_resident_address_unknown" class="formbold-form-label" style="display: inline-block;">Check if physical address is unknown</label>
        </div>
      </div>

      <div class="formbold-mb-3">
        <label for="u_permanent_resident_address_1" class="formbold-form-label">
          Address
        </label>
        <input
          type="text"
          name="u_permanent_resident_address_1"
          id="u_permanent_resident_address_1"
          class="formbold-form-input"
        />
      </div>

      <div class="formbold-mb-3">
        <label for="u_permanent_resident_address_2" class="formbold-form-label">
          Address Line 2:
        </label>
        <input
          type="text"
          name="u_permanent_resident_address_2"
          id="u_permanent_resident_address_2"
          class="formbold-form-input"
        />
      </div>

      <div class="formbold-mb-3">
        <label for="u_permanent_resident_address_city" class="formbold-form-label">
          City
        </label>
        <input
          type="text"
          name="u_permanent_resident_address_city"
          id="u_permanent_resident_address_city"
          class="formbold-form-input"
        />
      </div>
      
      <div class="formbold-input-flex">
        <div>
          <label for="u_permanent_resident_address_state" class="formbold-form-label">State:</label>
          <select name="u_permanent_resident_address_state" id="u_permanent_resident_address_state" class="formbold-form-select">
            <option value="" selected disabled>Please Choose One</option>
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
        </div>
        
        <div>
          <label for="u_permanent_resident_address_postal_code" class="formbold-form-label">Postal Code:</label>
          <input
            type="text"
            name="u_permanent_resident_address_postal_code"
            id="u_permanent_resident_address_postal_code"
            class="formbold-form-input"
            placeholder="xxxxx-xxxx"
            maxlength="10"
          />
        </div>
      </div>

      <hr/>

      <div class="formbold-input-flex">
        <p>Mailing Address For Shipment of Gov't Furnished Equipment <br/><small>(if applicable)</small> &mdash;</p>
      </div>

      <div class="formbold-input-flex">
        <p>
          <input type="checkbox" id="u_mailing_address_unknown" name="u_mailing_address_unknown" value="1" class="formbold-input-checkbox" v-model="shipping_different"></input>
          <label for="u_mailing_address_unknown" class="formbold-form-label" style="display: inline-block;">Check if mailing address is different from address above</label>
        </p>
      </div>

      <div class="formbold-mb-3" v-show="shipping_different === true">
        <label for="u_mailing_address_line_1" class="formbold-form-label">
          Mailing Address:
        </label>
        <input
          type="text"
          name="u_mailing_address_line_1"
          id="u_mailing_address_line_1"
          class="formbold-form-input"
        />
      </div>

      <div class="formbold-mb-3" v-show="shipping_different === true">
        <label for="u_mailing_address_line_2" class="formbold-form-label">
          Mailing Address Line 2:
        </label>
        <input
          type="text"
          name="u_mailing_address_line_2"
          id="u_mailing_address_line_2"
          class="formbold-form-input"
        />
      </div>

      <div class="formbold-mb-3" v-show="shipping_different === true">
        <label for="u_mailing_address_city" class="formbold-form-label">
          City:
        </label>
        <input
          type="text"
          name="u_mailing_address_city"
          id="u_mailing_address_city"
          class="formbold-form-input"
        />
      </div>
      
      <div class="formbold-input-flex" v-show="shipping_different === true">
        <div>
          <label for="u_mailing_address_state" class="formbold-form-label">State:</label>
          <select name="u_mailing_address_state" id="u_mailing_address_state" class="formbold-form-select">
            <option value="" selected disabled>Please Choose One</option>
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
        </div>
        
        <div>
          <label for="u_mailing_address_postal_code" class="formbold-form-label">Postal Code:</label>
          <input
            type="text"
            name="u_mailing_address_postal_code"
            id="u_mailing_address_postal_code"
            class="formbold-form-input"
            placeholder="xxxxx-xxxx"
            maxlength="10"
          />
        </div>
      </div>
<!--
      <div class="form-checkbox-row" style="margin-top: 36px;">
        <div>
          <input
            type="checkbox"
            name="u_mailing_address_unknown"
            id="u_mailing_address_unknown"
            class="formbold-input-checkbox"
            value="1"
          />
          <label for="u_mailing_address_unknown" class="formbold-form-label" style="display: inline-block;">Check if mailing address is unknown</label>
        </div>
      </div>
-->
      <hr/>

      <div class="formbold-input-flex">
        <p>Emergency Contact &mdash;</p>
      </div>

      <div class="formbold-input-flex">
        <div>
          <label for="u_emergency_contact_name" class="formbold-form-label">Name:</label>
          <input
            type="text"
            name="u_emergency_contact_name"
            id="u_emergency_contact_name"
            class="formbold-form-input"
            placeholder="First Last"
          />
        </div>
        <div>
          <label for="u_emergency_contact_phone" class="formbold-form-label">Phone Number:</label>
          <input
            type="text"
            name="u_emergency_contact_phone"
            id="u_emergency_contact_phone"
            class="formbold-form-input"
            placeholder="xxx-xxx-xxxx"
            maxlength="14"
          />
        </div>
      </div>

      <hr/>

      <div class="formbold-input-flex">
        <p>Status Designation &mdash;</p>
      </div>
      
      <div class="formbold-mb-3">
          <label for="u_diu_status" class="formbold-form-label">For DIU reporting purposes, you are coming to DIU as:</label>
          <select name="u_diu_status" id="u_diu_status" class="formbold-form-select" v-model="status" required>
            <option value="" selected disabled>Please choose one</option>
            <option value="Military on orders to DIU">Military on orders to DIU</option>
            <option value="Military Liaison/Detail">Military Detailee/Liaison to DIU</option>
            <option value="Military Mission Partner">Military Mission Partner to DIU</option>

            <option value="Government Civilian Hire by DIU">Government Civilian Hire by DIU</option>
            <option value="Government Civilian Detailee/Liaison to DIU">Government Civilian Detailee/Liaison to DIU</option>
            <option value="Government Civilian Mission Partner to DIU">Government Civilian Partner to DIU</option>

            <option value="Contractor">Contractor</option>
            <option value="Consultant">Consultant</option>
            <option value="IPA (Intergovernment Personnel Act)">IPA (Intergovernment Personnel Act)</option>
            <option value="Other, TBD or Do Not Know">Other, TBD or Do Not Know</option>

          </select>
      </div>

      <div class="formbold-mb-3" v-show="status === 'Military Liaison/Detail' || status === 'Military Mission Partner' || status === 'Government Civilian Detailee/Liaison to DIU' || status === 'Government Civilian Mission Partner to DIU' || status === 'Consultant' || status === 'IPA (Intergovernment Personnel Act)'">
        <div>
          <label for="u_parent_organization" class="formbold-form-label">Parent Organization Name:</label>
          <input id="u_parent_organization" type="text"
            name="u_parent_organization"
            class="formbold-form-input"
            placeholder="Name of parent organization"
            >
        </div>
      </div>

      <!--
      <div class="uploadBox" v-show="status === 'Military Liaison/Detail' || status === 'Military Mission Partner' || status === 'Military on orders to DIU'">
        <label for="moa" class="formbold-form-label">Upload Memorandum of Agreement</label>
        <input type="file" name="moa" id="moa" accept=".pdf, .PDF, .jpg, .JPG, .png, .PNG" class="form-file">
        <div class="status"></div>
      </div>
      -->
      
      <div class="formbold-input-flex" v-show="status === 'Military on orders to DIU' || status === 'Military Liaison/Detail' || status === 'Military Mission Partner'">
        <div>
          <label for="u_military_branch" class="formbold-form-label">Military Branch:</label>
          <select name="u_military_branch" id="u_military_branch" class="formbold-form-select">
            <option value="" selected disabled>Please choose one</option>
            <option value="Army">Army</option>
            <option value="Navy">Navy</option>
            <option value="Marines">Marines</option>
            <option value="Air Force">Air Force</option>
            <option value="Space Force">Space Force</option>
            <option value="Coast Guard">Coast Guard</option>
          </select>
        </div>

        <div>
          <label for="u_military_status" class="formbold-form-label">Military Status:</label>
          <select name="u_military_status" id="u_military_status" class="formbold-form-select">
            <option value="" selected disabled>Please choose one</option>
            <option value="Active Duty">Active Duty</option>
            <option value="Reservest">Reservest</option>
            <option value="National Guard">National Guard</option>
          </select>
        </div>
      </div>

      <div class="formbold-mb-3" v-show="status === 'Military on orders to DIU' || status === 'Military Liaison/Detail' || status === 'Military Mission Partner'">
        <label for="u_rank" class="formbold-form-label">Rank:</label>
        <select id="u_rank" name="u_rank" class="formbold-form-select">
          <option value="" selected disabled>Please Select Rank</option>
          <option value="E-1">E-1</option>
          <option value="E-2">E-2</option>
          <option value="E-3">E-3</option>
          <option value="E-4">E-4</option>
          <option value="E-5">E-5</option>
          <option value="E-6">E-6</option>
          <option value="E-7">E-7</option>
          <option value="E-8">E-8</option>
          <option value="E-9">E-9</option>
          <option value="O-1">0-1</option>
          <option value="O-2">0-2</option>
          <option value="O-3">0-3</option>
          <option value="O-4">0-4</option>
          <option value="O-5">0-5</option>
          <option value="O-6">0-6</option>
          <option value="O-7">0-7</option>
          <option value="O-8">0-8</option>
          <option value="O-9">0-9</option>
          <option value="O-10">0-10</option>
          <option value="CWO-1">CWO-1</option>
          <option value="CWO-2">CWO-2</option>
          <option value="CWO-3">CWO-3</option>
          <option value="CWO-4">CWO-4</option>
          <option value="CWO-5">CWO-5</option>
        </select>
      </div>

      <div class="uploadBox" v-show="status === 'Military on orders to DIU' || status === 'Military Liaison/Detail' || status === 'Military Mission Partner'">
        <label for="military_orders" class="formbold-form-label">Upload Military Orders (If Orders are available)</label>
        <input type="file" id="military_orders" accept=".pdf, .PDF" class="form-file">
        <div class="status"></div>
      </div>

      
      <div class="formbold-mb-3" v-show="status === 'Contractor'">
        <label for="u_contract_company" class="formbold-form-label">Contracting Company Name</label>
        <input
          type="text"
          name="u_contract_company"
          id="u_contract_company"
          class="formbold-form-input"
          placeholder="Contracting Company Name"
        />
      </div>

   

      <hr/>

      <div class="formbold-input-flex">
        <p>CAC Card Status &mdash;</p>
      </div>
      
      <div class="formbold-mb-3">
          <label for="u_cac_card_status" class="formbold-form-label">Do you have an active CAC Card?</label>
          <select name="u_cac_card_status" id="u_cac_card_status" class="formbold-form-select" v-model="cac" required>
            <option value="" selected disabled>Please choose one</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
      </div>

      <div class="formbold-input-flex" v-show="cac === 'Yes'">
        <div>
          <label for="u_cac_id" class="formbold-form-label">10-digit DOD Number:</label>
          <input
          type="text"
          name="u_cac_id"
          id="u_cac_id"
          class="formbold-form-input"
          placeholder="DOD ID Number"
        />
        </div>

        <div>
          <label for="u_cac_expiry_date" class="formbold-form-label">CAC Expiry Date:</label>
          <input
          type="date"
          name="u_cac_expiry_date"
          id="u_cac_expiry_date"
          class="formbold-form-input"
          placeholder="CAC Expiry Date"
        />
        </div>
      </div>

      <hr/>

      <!-- Removed 11/2/2026
      <div class="formbold-input-flex">
        <p>Passport Status &mdash;</p>
      </div>
      
      <div class="formbold-mb-3">
          <label for="u_passport_status" class="formbold-form-label">Do you have a valid passport?</label>
          <select name="u_passport_status" id="u_passport_status" class="formbold-form-select" v-model="passport" required>
            <option value="" selected disabled>Please choose one</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
      </div>

      <div class="formbold-input-flex" v-show="passport === 'Yes'">
        <div>
          <label for="u_passport_id" class="formbold-form-label">ID Number:</label>
          <input
          type="text"
          name="u_passport_id"
          id="u_passport_id"
          class="formbold-form-input"
          placeholder="ID Number"
        />
        </div>

        <div>
          <label for="u_passport_expiry_date" class="formbold-form-label">Passport Expiry Date:</label>
          <input
          type="date"
          name="u_passport_expiry_date"
          id="u_passport_expiry_date"
          class="formbold-form-input"
          placeholder="Passport Expiry Date"
        />
        </div>
      </div>
      -->

      <input type="hidden" id="u_intake_form_received" name="u_intake_form_received" v-model="selectedDate" />

      <button class="formbold-btn" id="submit-button">&#128274; Securely Update Your Information</button>
    </form>

    <hr/>
    <p class="formbold-form-label"><strong>Privacy Act of 1974 Statement</strong> - Pursuant to 5 U.S.C. § 552a(e)(3), this Privacy Act Statement serves to inform you of the following concerning the collection of the information on this form.</p>
    <ul class="formbold-form-label">
      <li><strong>A. AUTHORITY:</strong> DIU is authorized to collect the Personally Identifiable Information (PII) by and through the following authority 5 U.S.C. § 552a(e)(3), 5 U.S.C. § 301, 44 U.S.C. § 3101, 10 U.S.C. § 136, 10 U.S.C. § 655, and DoDI 1304.02.</li>
      <li><strong>B. PURPOSE:</strong> The primary purpose for soliciting this information is ensure a streamlined onboarding process for new arrivals at DIU and to expedite the notification process in the event of an emergency and/or death of the member assigned to DIU.</li>
      <li><strong>C. ROUTINE USES:</strong> The information solicited on this form may be made available as a "routine use" to other government agencies to assist. DIU in making determinations about member's eligibility to access classified information and for law enforcement and administration purposes.</li>
      <li><strong>D. CONSEQUENCES OF FAILURE TO PROVIDE INFORMATION:</strong> The disclosure of your PII is voluntary. However, a failure to provide the requested information in whole or part will inhibit our ability to ensure an expeditious onboarding at DIU.</li>
    </ul>
  </div>
</div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'blank' })

useHead({
  title: 'DIU Onboarding'
})

const getTodayDate = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const status = ref('')
const cac = ref('')
const fileuploadcount = ref(0)
const shipping_different = ref(false)
const user = ref(null)
const selectedDate = ref(getTodayDate())
const form = ref(null)

async function submit () {
  if (fileuploadcount.value < 4) {
    window.scrollTo(0, 0)
    alert('Please Upload Your Forms and Certificates')
    return false
  }

  const formEl = form.value
  const formData = new FormData(formEl)
  const formPayload = Object.fromEntries(formData.entries())

  if (shipping_different.value === false) {
    formPayload.u_mailing_address_line_1 = formPayload.u_permanent_resident_address_1 ?? ''
    formPayload.u_mailing_address_line_2 = formPayload.u_permanent_resident_address_2 ?? ''
    formPayload.u_mailing_address_city = formPayload.u_permanent_resident_address_city ?? ''
    formPayload.u_mailing_address_state = formPayload.u_permanent_resident_address_state ?? ''
    formPayload.u_mailing_address_postal_code = formPayload.u_permanent_resident_address_postal_code ?? ''
  }

  const finalPayload = {
    ...formPayload,
    email: user.value.email,
    expires: user.value.expires,
    sig: user.value.sig
  }

  try {
    document.getElementById('submit-button').textContent = 'Submiting...'
    const response = await $fetch.raw('https://f75hz6cock.execute-api.us-gov-west-1.amazonaws.com/default/hr-update-servicenow-profile', {
      method: 'POST',
      body: finalPayload
    })
    console.log(JSON.stringify(response))

    if (response.status === 200) {
      window.location.href = 'https://www.diu.mil/profile-updated'
    }
  } catch (error) {
    document.getElementById('submit-button').textContent = 'Error- Try Again'
    console.error('Submission error:', error)
  } finally {
    console.log('FINALLY')
  }
}

async function uploadAttachment (e) {
  const formFile = document.getElementById(e.target.id)
  const uploadStatus = formFile.nextElementSibling
  const fileName = formFile.id

  if (!formFile.files[0]) {
    uploadStatus.innerHTML = 'Please select a file'
    return false
  }

  const lambdaFunction = 'https://1v6101hggi.execute-api.us-gov-west-1.amazonaws.com/default/hr-upload-docs'
  const file = formFile.files[0]

  if (!file) {
    uploadStatus.innerHTML = 'Please select a file'
    return
  }

  if (file.type !== 'application/pdf' && file.type !== 'image/jpeg' && file.type !== 'image/jpg' && file.type !== 'image/png') {
    uploadStatus.innerHTML = 'Please select an accepted file typee'
    return
  }

  function returnFileExt (fname) {
    return fname.slice((fname.lastIndexOf('.') - 1 >>> 0) + 2)
  }

  if (returnFileExt(file.name.toLowerCase()) !== 'pdf' && returnFileExt(file.name.toLowerCase()) !== 'jpg' && returnFileExt(file.name.toLowerCase()) !== 'jpeg' && returnFileExt(file.name.toLowerCase()) !== 'png') {
    uploadStatus.innerHTML = 'Please select an accepted file type'
    return
  }

  uploadStatus.innerHTML = 'Making secure connection...'

  try {
    const fileKey = `${user.value.sys_id}/${fileName}.${returnFileExt(file.name.toLowerCase())}`
    const params = new URLSearchParams({
      fileName: fileKey,
      sig: user.value.sig,
      expires: user.value.expires,
      sys_id: user.value.sys_id,
      email: user.value.email
    })

    const apiUrl = `${lambdaFunction}?${params.toString()}`
    const response = await $fetch(apiUrl)

    console.log(response)

    const { uploadUrl } = response

    uploadStatus.innerHTML = 'Uploading file...'

    const uploadResponse = await $fetch.raw(uploadUrl, {
      method: 'PUT',
      body: file,
      headers: {
        'Content-Type': file.type
      }
    })

    if (uploadResponse.status === 200) {
      fileuploadcount.value++
      uploadStatus.innerHTML = '<span style="color:green;">&check; Upload Success!</span>'
    } else {
      uploadStatus.innerHTML = `Upload failed: ${uploadResponse.statusText}`
    }
  } catch (error) {
    console.error('Error during upload:', error)
    uploadStatus.innerHTML = '<span style="color:red;">&times; Upload Failed. Please try reattaching the file</span>'
  }
}

onMounted(() => {
  try {
    const hash = window.location.hash.substring(1)
    const params = new URLSearchParams(hash)

    const userData = {
      sys_id: params.get('sys_id'),
      email: params.get('email'),
      full_name: params.get('full_name'),
      expires: params.get('expires'),
      sig: params.get('sig')
    }

    if (!userData.sys_id || !userData.sig || !userData.expires) {
      throw new Error('Unauthorized')
    }

    if (Date.now() > parseInt(userData.expires)) {
      alert('This link has expired.')
      return
    }

    user.value = userData

    window.history.replaceState(null, null, window.location.pathname)
  } catch (e) {
    showError({ statusCode: 500, message: 'Unauthorized' })
  }

  document.getElementById('Cert_Cyber_Training').addEventListener('change', uploadAttachment)
  document.getElementById('Cert_Telework').addEventListener('change', uploadAttachment)
  document.getElementById('Form_DD2875').addEventListener('change', uploadAttachment)
  document.getElementById('Form_DIU_Non_Disclosure_Agreement').addEventListener('change', uploadAttachment)
  document.getElementById('military_orders').addEventListener('change', uploadAttachment)
})
</script>

<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  .left_side, .right_side, input, li {
    font-family: 'Inter', sans-serif !important;
    font-optical-sizing: auto;
    font-style: normal;
    font-variation-settings: "slnt" 0;
    color:#536387;
  }
  ::placeholder {
    color:#536387;
  }
  .uploadBox { margin-top: 20px; border:solid 1px #ccc; padding:10px; border-radius: 5px; }
  .uploadBox .status { margin-top: 10px; }
  hr {
    border-top: none;
    margin: 40px 0;
  }
  .page_wrapper {
    display: flex;
    flex-wrap: wrap;
  }
  .left_side {
    flex:1 1 450px;
    background-color: #0d66bb;
  }
  .left_side a {
    color:#ffffff;
  }
  .left_side img {
    filter: brightness(100);
    max-width: 250px;
    margin-bottom: 20px;
  }
  .left_side_sticky {
    position: sticky;
    margin: 40px;
    top: 40px;
    color: white;
  }
  .left_side h1 {
    color: white;
  }
  #pii-form { display: block; }
  .formbold-mb-3 {
    margin-bottom: 15px;
  }
  .formbold-relative {
    position: relative;
  }
  .formbold-opacity-0 {
    opacity: 0;
  }
  .formbold-stroke-current {
    stroke: currentColor;
  }
  #supportCheckbox:checked ~ div span {
    opacity: 1;
  }

  .formbold-main-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    flex:2 2 450px;
    margin-top: 40px;
    margin-bottom: 80px;
  }

  .formbold-form-wrapper {
    margin: 0 auto;
    max-width: 570px;
    width: 100%;
    background: white;
    padding: 20px;
  }

  .formbold-img {
    margin-bottom: 45px;
  }

  .formbold-form-title {
    margin-bottom: 30px;
  }
  .formbold-form-title h2 {
    font-weight: 600;
    font-size: 28px;
    line-height: 34px;
    color: #07074d;
  }
  .formbold-form-title p {
    font-size: 16px;
    line-height: 24px;
    color: #536387;
    margin-top: 12px;
  }

  .formbold-input-flex {
    display: flex;
    gap: 20px;
    margin-bottom: 15px;
  }
  .formbold-input-flex > div {
    width: 50%;
  }
  @media screen and (max-width:400px) {
    .formbold-input-flex > div {
      width: 100%;
    }
  }
  .formbold-form-input {
    width: 100%;
    padding: 13px 22px;
    border-radius: 5px;
    border: 1px solid #dde3ec;
    background: #ffffff;
    font-weight: 500;
    font-size: 16px;
    color: #536387;
    outline: none;
    resize: none;
  }
  .formbold-form-input:focus {
    border-color:#0d66bb;
    box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.05);
  }
  .formbold-form-input:disabled {
    color:#808080;
    font-family: monospace;
  }
  .formbold-form-label {
    color: #536387;
    font-size: 14px;
    line-height: 24px;
    display: block;
    margin-bottom: 10px;
  }

  .formbold-checkbox {
    height: 1rem;
    width: 1rem;
    color: #4f46e5;
    margin-right: 0.5rem;  
  }
  input[type="checkbox"] {
    background-color: initial;
    cursor: default;
    appearance: auto;
    box-sizing: border-box;
    margin: 3px 3px 3px 4px;
    padding: initial;
    border: initial;
}

/* Styling for the file input */
    .form-file {
        display: block;
        width: 100%;
        margin-bottom: 0;
        font-size: 0.875rem; /* 14px */
        color: #374151;
    }

    /* Custom styling for file input button */
    .form-file::file-selector-button {
        margin-right: 1rem;
        padding: 0.5rem 1rem;
        border: 1px solid #374151;
        border-radius: 0.375rem;
        background-color: #f9fafb;
        color: #374151;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.2s;
    }

    .form-file::file-selector-button:hover {
        background-color: #f3f4f6;
    }

  .formbold-btn {
    font-size: 16px;
    border-radius: 5px;
    padding: 14px 25px;
    border: none;
    font-weight: 500;
    background-color: #0d66bb;
    color: white;
    margin-top: 25px;
    filter:grayscale(0);
    cursor: pointer;
  }
  .formbold-btn:hover {
    box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.5);
    cursor: pointer;
  }

  .formbold-btn:disabled {
    filter:grayscale(100);
  }

  .formbold-form-select {
    width: 100%;
    padding: 12px 22px;
    border-radius: 5px;
    border: 1px solid #dde3ec;
    background: #ffffff;
    font-size: 16px;
    color: #536387;
    outline: none;
    resize: none;
  }
</style>