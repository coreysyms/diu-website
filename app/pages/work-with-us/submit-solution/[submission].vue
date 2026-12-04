<template>
  <main class="submit-aol">

    <header class="blue">
      <div class="row max-6">
        <div class="text">
          <div class="richtext lead">
            <h6>Responses Due By</h6>
            <p>{{ aoi.u_aoi_close_date_string }}</p>
            <p v-if="aoi.u_aoi_process_link">
              <a v-if="aoi.u_project_type === '4022 OT - CLASS ACT'" :href="aoi.u_aoi_process_link" target="_blank" class="button">Solicitation</a>
              <a v-else :href="aoi.u_aoi_process_link" target="_blank" class="button">View CSO procedures</a>
            </p>
          </div>
          <div class="heading">
            <h6 class="eyebrow">Work With Us - Commercial Companies - Submit Solution</h6>
            <h1>{{ aoi.u_aoi_title }}</h1>
            <p><hr style="border:none; border-top:solid 1px rgba(255,255,255,0.25); margin-top: 70px; margin-bottom: 30px;"/></p>
            <p>We look forward to your solution &mdash;<br/>To submit, scroll to the form at the bottom of this page.</p>
          </div>
        </div>
      </div>
    </header>

    <section class="info">
      <div class="row" style="display:block;">
        <div class="description">
          <h3>Project Description</h3>
          <div class="interest" v-html="aoi.u_area_of_interest"></div>
        </div>

        <div class="supporting">
          <div v-if="aoi.u_eligibility_requirements !== null">
            <h3 v-if="aoi.u_eligibility_requirements !== null">Eligibility Requirements</h3>
            <div v-if="aoi.u_eligibility_requirements !== null" v-html="aoi.u_eligibility_requirements"></div>
          </div>
          <div v-if="aoi.u_intended_contracting_shop">
            <h3 v-if="aoi.u_intended_contracting_shop">Awarding Process</h3>
            <p v-if="aoi.u_intended_contracting_shop" v-html="aoi.u_intended_contracting_shop"></p>
          </div>
          <div v-if="aoi.u_solicitation_faqs">
            <h3 v-if="aoi.u_solicitation_faqs">FAQs</h3>
            <div v-if="aoi.u_solicitation_faqs" v-html="aoi.u_solicitation_faqs" class="faqs"></div>
          </div>
        </div>

        <div class="scalescores"  v-if="aoi.show_scores === true">
          <h3>DIU Project Scale Score</h3>
          <p>DIU selects and executes projects that align with our mission imperative: accelerate the Department of Defense's adoption of commercial technology at speed and scale. To that end, we evaluate each project according to a detailed rubric to ensure it meets essential criteria. These include its capacity to address critical tactical or operational gaps, potential to scale to many end users, ability to generate outsize impact and/or to scale impact through outsized leverage, and ability to deliver strategic effects against national defense priorities—all in a way that helps deter major conflict and win, if forced to fight.</p>
          <p>The Scale Scorecard seeks to make it easier for the commercial sector to assess various flavors of process, funding, organizational, and other risks relative to the potential strategic impact and scale of the opportunity. It also makes it easier to assess the balance between process risk versus strategic scale and funding. Although these risks cannot be managed to zero, the Scale Scorecard ensures we are sending a clear demand signal to industry that incentivizes the development and deployment of critical capabilities while positioning companies for success in the defense market.</p>
          <p>Critically, the intent here is not to reduce risk to zero, or to discourage commercial partners from taking risk.  On the contrary, the intent of these forms is to help commercial tech companies and funders to assess risk, and to level the playing field in doing so, so that both experienced players and new entrants can more effectively take risk in the national security arena, just as they do in their commercial endeavors.</p>


          <div class="scalescorewrapper">
            <h4>Project Scale Score</h4>
            <!--<p class="lead">Overall, the stakeholder scores for {{ aoi.u_aoi_title }} send a {{ aoiLabel }} signal for project potential and support for the procurement of a commercial solution at scale, on behalf of the mission partner.</p>-->          
            <p v-if="aoi.u_scale_score_summary" class="lead">{{ aoi.u_scale_score_summary }}</p>

            <h5>Stakeholder Scores</h5>
            <div class="scalescore_wrapper">
              <div v-if="aoi.u_CCMD" class="scalescore" :data-score="aoi.u_CCMD">
                <p><div class="tooltip">CCMD<span class="tooltiptext">Inclusive of regional or functional commands relevant to the project (more about CCMDs <a href="https://www.defense.gov/About/combatant-commands/" target="_blank">here</a>).</span></div></p>
                <div class="chickletwrapper">
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                </div>
              </div>
              <div v-if="aoi.u_SERVICES" class="scalescore" :data-score="aoi.u_SERVICES">
                <p><div class="tooltip">SERVICES<span class="tooltiptext">Inclusive of any Service—Army, Marine Corps, Navy, Air Force, Space Force, Coast Guard, and National Guard—relevant to the project (more about Services <a href="https://www.defense.gov/about/our-forces" target="_blank">here</a>).</span></div></p>
                <div class="chickletwrapper">
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                </div>
              </div>
              <div v-if="aoi.u_CONGRESS" class="scalescore" :data-score="aoi.u_CONGRESS">
                <p><div class="tooltip">CONGRESS<span class="tooltiptext">Ranges from committees such as the Senate and House Armed Services Committees to individual members.</span></div></p>
                <div class="chickletwrapper">
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                </div>
              </div>
              <div v-if="aoi.u_OSD_JS" class="scalescore" :data-score="aoi.u_OSD_JS">
                <p><div class="tooltip">OSD/JS<span class="tooltiptext">The <a href="https://www.defense.gov/About/office-of-the-secretary-of-defense/" target="_blank">Office of the Secretary of Defense</a> is responsible for policy development, planning, resource management, and program evaluation.</br></br>The <a href="https://www.jcs.mil/About/" target="_blank">Joint Staff</a> assists the Chairman of the Joint Chiefs of Staff in his or her duties as principal military adviser to the President, Secretary of Defense, and the National Security Council. </span></div></p>
                <div class="chickletwrapper">
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                </div>
              </div>
              <div v-if="aoi.u_OTHER_AGENCIES" class="scalescore" :data-score="aoi.u_OTHER_AGENCIES">
                <p><div class="tooltip">OTHER AGENCIES<span class="tooltiptext">May include other <a href="https://en.wikipedia.org/wiki/List_of_U.S._Department_of_Defense_agencies" target="_blank">defense agencies</a> or <a href="https://en.wikipedia.org/wiki/Combat_support_agency" target="_blank">combat support agencies</a> with a direct interest in the project.</span></div></p>
                <div class="chickletwrapper">
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                  <div class="chicklet"></div>
                </div>
              </div>
            </div>
          </div>

          <h5>What does the score mean?</h5>
          <p>We assess scale, going from an early signal up through significant signal.</p>

          <div class="scalescore_wrapper key">
            <div class="scalescore" data-score="1">
              <p>Early Signal (1/5)</p>
              <div class="chickletwrapper">
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
              </div>
              <p>Strong project potential, but clear commitment for scale is not yet locked in.</p>
            </div>
            <div class="scalescore" data-score="2">
              <p>Moderate Signal (2/5)</p>
              <div class="chickletwrapper">
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
              </div>
              <p>Strong project potential, with demonstrated momentum toward locking in commitment for scale.</p>
            </div>
            <div class="scalescore" data-score="3">
              <p>Average Signal (3/5)</p>
              <div class="chickletwrapper">
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
              </div>
              <p>Strong project potential, with increased signal for commitment to scale though there are gaps to address.</p>
            </div>
            <div class="scalescore" data-score="4">
              <p>Strong Signal (4/5)</p>
              <div class="chickletwrapper">
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
              </div>
              <p>Strong project potential, with all major dimensions associated with commitment to scale covered. No major gaps exist.</p>
            </div>
            <div class="scalescore" data-score="5">
              <p>Significant Signal (5/5)</p>
              <div class="chickletwrapper">
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
                <div class="chicklet"></div>
              </div>
              <p>Critical project potential, with a clear and durable path to scale.</p>
            </div>
          </div>

          <h5>How did we calculate these scores?</h5>
          <p>This assessment entails analyzing both public and private statements and engaging with relevant leaders from each group, including potential users of the final solution. The Scale Scorecard approach to green lighting projects allows DIU to take on technical risks to ignite innovation while minimizing process risks that could delay or prevent the adoption and scaling of proven solutions.</p>
          <p>Ultimately, each stakeholder group receives a scale score that is an <strong>aggregate measure of project support across four categories:</strong> leadership, prioritization, planning and execution, and funding. A higher score indicates greater alignment with the conditions necessary for broader adoption and scaling of a proven solution, as of the time of the assessment.* The level and relevance of scaling support from each stakeholder group can differ across projects, given the temporal nature of achieving scale. Therefore, variations in scores are natural and anticipated. A low score may suggest that, although the parameters to initiate a prototype project have been met, we are still actively working to unlock conditions for maximum strategic effect.</p>
          <ol>
            <li>
              <strong>Leadership Support:</strong> <em>Do senior decision makers support the project?</em>
              <p>Support from senior decision-makers reflects the strategic priority and resilience of demand for a project. Leaders influence priorities and the allocation of resources necessary to the adoption and scaling of successful capabilities yielded by a project.</p>
            </li>
            <li>
              <strong>Prioritization Support:</strong> <em>How tightly is this project tied to an existing requirement? Is it a top priority?</em>
              <p>Requirements and priorities formally approved by government bodies, such as the Joint Requirements Oversight Council, usually receive funding and are delegated to specific offices for execution.</p>
            </li>
            <li>
              <strong>Planning & Execution Support:</strong> <em>How supportive are the relevant future operational planners and acquisition offices? How much of a priority is this project for the operational planners and acquisition offices involved?</em>
              <p>Planning and acquisition staff are responsible for aligning capabilities with military outcomes through operational plans or concepts of operation, and overseeing the pipeline for soliciting, evaluating, delivering, and sustaining capabilities.</p>
            </li>
            <li>
              <strong>Funding Support:</strong> <em> Is the funding meaningful, proximate, and durable?</em>
              <p>The color of money, source, amount, and durability of funding available is essential to understanding the overall opportunity.</p>
            </li>
          </ol>

          <hr/>
          <p><strong>*Disclaimer:</strong> This assessment measures conditions for adoption and scaling. It does not guarantee or imply any level of assurance regarding contracting or acquisition actions.</p>
          <hr/>
        </div>
      
      </div>
    
    </section>
  
    <!--<BaseSection v-if="beforeSubmissionSection" :fields="beforeSubmissionSection.fields" :typename="beforeSubmissionSection.sys.contentType.sys.id" />--->
    <section class="before-you-submit"><!----> <div class="row"><!----> <div class="richtext">
      <h2>Before You Submit</h2>
      <h3>What we recommend you include when you submit a solution brief.</h3>
      <p>When you submit to a DIU solicitation, we'll ask you to include a solution brief. <a href="/solution-brief-guidance">Here's some guidance about what that entails.</a></p>
      <p></p>
      
      <div v-if="aoi.u_project_type !== '2374a Prize Challenge'">
        <h3>Potential Follow-On Production Contract for Prototype Other Transaction Agreements</h3>
        <p>Companies are advised that any Prototype Other Transaction (OT) agreement awarded in response to this solicitation may result in the direct award of a follow-on production contract or agreement without the use of further competitive procedures. Follow-on production activities will result from successful prototype completion.</p>
        <p>The follow-on production contract or agreement will be available for use by one or more organizations within the Department of Defense. As a result, the magnitude of the follow-on production contract or agreement could be significantly larger than that of the Prototype OT agreement. All Prototype OT agreements will include the following statement relative to the potential for follow-on production: “In accordance with 10 U.S.C. § 4022(f), and upon a determination that the prototype project for this transaction has successfully been completed, this competitively awarded Prototype OT agreement may result in the award of a follow-on production contract or transaction without the use of competitive procedures.”</p>
        <p><a href="https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/DoD_OT_Guide_JUL_2023_final+(1).pdf" target="_blank" rel="noreferrer">2023 Other Transaction Guide</a></p>
      </div>

      <p></p>
      <h3>Common issues with submissions</h3>
      <p>If you are having problems uploading your AOI submission to DIU, it may be one of these common issues with submitting, <a href="/aoi-submissions-uploading-problems-and-options">click here for solutions to common submission issues</a>.</p>
      <p></p>
      </div>
      </div>
    </section>

    <section class="aoiCta askForHelp blue">
      <div class="row">
        <h3>Have a question about this solicitation?</h3>
        <div class="text">
          <p>Need clarification? Having technical issues?<br/>Reach out to our team.</p>
          <p class="target">
            <nuxt-link :to="`/general-inquiry?interest=${aoi.sys_id}&help=aoi`" class="button white" style="display:inline-block;">Contact Us</nuxt-link>
          </p>
        </div>
      </div>
    </section>

    <section class="submission lightblue" aria-labelledby="solution-form-title">
      <div class="row">
        <h3 id="solution-form-title">Submission Form</h3>
        <p>Fields marked with * are required.</p>
      </div>

      <div class="row">
        <form ref="form" class="submission_form" id="submission_form" aria-labelledby="solution-form-title" @submit.prevent="onSubmit">
          <div v-if="formStatus" id="solution-form-status" class="form-status" role="alert" aria-atomic="true" tabindex="-1">{{ formStatus }}</div>
          <input type="hidden" name="aoi_submission_id" :value="aoi.number" />
          <input type="hidden" name="sys_id" id="sys_id" :value="aoi.sys_id" />
          <input type="hidden" name="aoi_title" id="aoi_title" :value="aoi.u_aoi_title" />
          <input type="hidden" name="submission_id" :value="uuid" />

          <fieldset>
            <legend>Company Information</legend>
            <div class="fieldset-fields">
          <div class="half">
            <label for="company_name" class="is-required">Company Name</label>
            <input type="text" name="company_name" id="company_name" autocomplete="organization" placeholder="Name" maxlength="255" required />
          </div>
          
          <div class="half">
            <label for="company_street_address" class="is-required">Company Street Address</label>
            <input type="text" name="company_street_address" id="company_street_address" autocomplete="address-line1" placeholder="Street Address - Line 1" maxlength="255" required />
            <label for="company_street_address_line_2" class="sr-only">Company Street Address Line 2</label>
            <input type="text" name="company_street_address_line_2" id="company_street_address_line_2" autocomplete="address-line2" placeholder="Street Address - Line 2" maxlength="255" />
          </div>

          <div class="break"></div>

          <div class="forth">
            <label for="company_country" class="is-required">Company Country</label>
            
              <country-select v-model="country" :country="country" topCountry="US" id="company_country" name="company_country" autocomplete="country" required />
            
          </div>
          <div class="forth">
            <label for="company_state" class="is-required">Company State</label>
            
            <region-select v-model="region" :country="country" :regionName="true" :region="region" name="company_state" id="company_state" autocomplete="address-level1" placeholder="State / Province / Region" required />
            
          </div>
          <div class="forth">
            <label for="company_city" class="is-required">Company City</label>
            <input type="text" name="company_city" id="company_city" autocomplete="address-level2" placeholder="City" maxlength="40" required/>
          </div>
          <div class="forth">
            <label for="company_postal_code" class="is-required">Company Postal Code</label>
            <input type="text" name="company_postal_code" id="company_postal_code" autocomplete="postal-code" placeholder="Postal / Zip Code" maxlength="20" required />
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Company Contact Information</legend>
            <div class="fieldset-fields">
          <div class="third">
            <label for="contact_email" class="is-required">General Email</label>
            <input type="email" name="contact_email" id="contact_email" autocomplete="email" placeholder="Email Address" maxlength="80" pattern="[^@\s]+@[^@\s]+\.[^@\s]+" required />
          </div>
          <div class="third">
            <label for="contact_phone" class="is-required">General Phone Number</label>
            <input type="tel" name="contact_phone" id="contact_phone" autocomplete="tel" placeholder="Phone Number" maxlength="40" required />
          </div>
          <div class="third">
            <label for="contact_website" class="is-required">Website</label>
            <p id="website-hint" class="field-hint">Include https://</p>
            <input type="url" name="contact_website" id="contact_website" autocomplete="url" pattern="https://.*" placeholder="https://example.com" aria-describedby="website-hint" maxlength="255" required />
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Submitter Information</legend>
            <div class="fieldset-fields">
          <div class="half">
            <label for="submitter_first_name" class="is-required">Your First Name</label>
            <input type="text" name="submitter_first_name" id="submitter_first_name" autocomplete="given-name" placeholder="First Name" maxlength="40" required />
            <label for="submitter_last_name" class="is-required">Your Last Name</label>
            <input type="text" name="submitter_last_name" id="submitter_last_name" autocomplete="family-name" placeholder="Last Name" maxlength="80" required />
          </div>
          <div class="half">
            <label for="submitter_job_title" class="is-required">Job Title</label>
            <input type="text" name="submitter_job_title" id="submitter_job_title" autocomplete="organization-title" placeholder="Title" maxlength="128" required />
          </div>
          <div class="third">
            <label for="submitter_email" class="is-required">Email Address</label>
            <input type="email" name="submitter_email" id="submitter_email" autocomplete="email" placeholder="Email Address" pattern="[^@\s]+@[^@\s]+\.[^@\s]+" maxlength="80" required />
          </div>
          <div class="third">
            <label for="submitter_phone_office" class="is-required">Phone Number (Office)</label>
            <input type="tel" name="submitter_phone_office" id="submitter_phone_office" autocomplete="tel" placeholder="Office" maxlength="40" required />
          </div>
          <div class="third">
            <label for="submitter_phone_mobile">Phone Number (Mobile)</label>
            <input type="tel" name="submitter_phone_mobile" id="submitter_phone_mobile" autocomplete="tel" placeholder="Mobile" maxlength="40" />
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Is your company headquarters address different from your company address?</legend>
            <div class="fieldset-fields">
          <div class="full">
          <input type="radio" name="company_headquerters_different_address" id="company_headquerters_different_address_no" value="false" v-model="companyHeadquartersDifferent" /><label for="company_headquerters_different_address_no">No</label><br/>
          <input type="radio" name="company_headquerters_different_address" id="company_headquerters_different_address_yes" value="true" v-model="companyHeadquartersDifferent" /><label for="company_headquerters_different_address_yes">Yes, a different address.</label>
          </div>
            </div>
          </fieldset>

          <fieldset v-if="companyHeadquartersDifferent === 'true'">
            <legend>Please tell us your company headquarters address</legend>
            <div class="fieldset-fields">
          <div class="half" v-if="companyHeadquartersDifferent === 'true'">
            <label for="company_headquarters_street_address">Headquarters Street Address</label>
            <input type="text" name="company_headquarters_street_address" id="company_headquarters_street_address" autocomplete="address-line1" placeholder="Street Address - Line 1" maxlength="255" />
            <label for="company_headquarters_street_address_line_2" class="sr-only">Headquarters Street Address Line 2</label>
            <input type="text" name="company_headquarters_street_address_line_2" id="company_headquarters_street_address_line_2" autocomplete="address-line2" placeholder="Street Address - Line 2" maxlength="255" />
          </div>

          <div class="break" v-if="companyHeadquartersDifferent === 'true'"></div>

          <div class="forth" v-if="companyHeadquartersDifferent === 'true'">
            <label for="company_headquarters_country">Headquarters Country</label>
            
            <country-select v-model="hq_country" :country="hq_country" usei18n="false" topCountry="US" id="company_headquarters_country" name="company_headquarters_country" />
            
          </div>
          <div class="forth" v-if="companyHeadquartersDifferent === 'true'">
            <label for="company_headquarters_state">Headquarters State</label>
            
            <region-select v-model="hq_region" :country="hq_country" usei18n="false" :region="hq_region" name="company_headquarters_state" id="company_headquarters_state" placeholder="State / Province / Region" />
            
          </div>
          <div class="forth" v-if="companyHeadquartersDifferent === 'true'">
            <label for="company_headquarters_city">Headquarters City</label>
            <input type="text" name="company_headquarters_city" id="company_headquarters_city" placeholder="City" maxlength="40" />
          </div>
          <div class="forth" v-if="companyHeadquartersDifferent === 'true'">
            <label for="company_headquarters_postal_code">Headquarters Postal Code</label>
            <input type="text" name="company_headquarters_postal_code" id="company_headquarters_postal_code" autocomplete="postal-code" placeholder="Postal / Zip Code" maxlength="20" />
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Is your company a partially or wholly owned subsidiary of another company?</legend>
            <div class="fieldset-fields">
          <div class="full">
          <input type="radio" name="parent_company" id="parent_company_false" value="false" v-model="parentCompany" /><label for="parent_company_false">No</label><br/>
          <input type="radio" name="parent_company" value="true" id="parent_company_true" v-model="parentCompany" /><label for="parent_company_true">Yes, partially or wholly owned.</label>
          </div>
            </div>
          </fieldset>

          <fieldset v-if="parentCompany === 'true'">
            <legend>Please tell us about your parent company</legend>
            <div class="fieldset-fields">
          <div class="half" v-if="parentCompany === 'true'">
            <label for="parent_company_name" class="is-required">Parent Company Name</label>
            <input type="text" name="parent_company_name" id="parent_company_name" placeholder="Name" maxlength="255" required />
          </div>
          
          <div class="half" v-if="parentCompany === 'true'">
            <label for="parent_company_street_address">Parent Company Street Address</label>
            <input type="text" name="parent_company_street_address" id="parent_company_street_address" autocomplete="address-line1" placeholder="Street Address - Line 1" maxlength="255" />
            <label for="parent_company_street_address_line_2" class="sr-only">Parent Company Street Address Line 2</label>
            <input type="text" name="parent_company_street_address_line_2" id="parent_company_street_address_line_2" autocomplete="address-line2" placeholder="Street Address - Line 2" maxlength="255" />
          </div>

          <div class="break" v-if="parentCompany === 'true'"></div>

          <div class="forth" v-if="parentCompany === 'true'">
            <label for="parent_company_country">Parent Company Country</label>
            
            <country-select v-model="parent_country" :country="parent_country" usei18n="false" topCountry="US" id="parent_company_country" name="parent_company_country" />
            
          </div>
          <div class="forth" v-if="parentCompany === 'true'">
            <label for="parent_company_state">Parent Company State</label>
            
            <region-select v-model="parent_region" :country="parent_country" usei18n="false" :region="parent_region" name="parent_company_state" id="parent_company_state" placeholder="State / Province / Region" />
            
          </div>
          <div class="forth" v-if="parentCompany === 'true'">
            <label for="parent_company_city">Parent Company City</label>
            <input type="text" name="parent_company_city" id="parent_company_city" placeholder="City" maxlength="40" />
          </div>
          <div class="forth" v-if="parentCompany === 'true'">
            <label for="parent_company_postal_code">Parent Company Postal Code</label>
            <input type="text" name="parent_company_postal_code" id="parent_company_postal_code" placeholder="Postal / Zip Code" maxlength="20" />
          </div>

          <div class="half" v-if="parentCompany === 'true'">
            <label for="parent_company_ownership_stake">Ownership Stake</label>
            <input type="number" name="parent_company_ownership_stake" id="parent_company_ownership_stake" placeholder="Percentage Owned (0%-100%)" maxlength="255" />
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Is your company currently operating in stealth mode?</legend>
            <div class="fieldset-fields">
          <div class="full">
          <input type="radio" name="in_stelth_mode" value="no" id="in_stelth_mode_no" checked /><label for="in_stelth_mode_no">No</label><br/>
          <input type="radio" name="in_stelth_mode" value="yes" id="in_stelth_mode_yes" /><label for="in_stelth_mode_yes">Yes</label><br/>
          <input type="radio" name="in_stelth_mode" value="yes-but" id="in_stelth_mode_yes_but" /><label for="in_stelth_mode_yes_but">No, but the product or service described in my solution brief is being developed in stealth mode.</label>
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Is this your company's first submission to a Defense Innovation Unit solicitation?</legend>
            <div class="fieldset-fields">
          <div class="full">
          <p id="first-submission-hint" class="field-hint">This applies to solution briefs submitted in response to project-specific solicitations.</p>
          <input type="radio" name="first_submission" id="first_submission_no" value="false" checked aria-describedby="first-submission-hint" /><label for="first_submission_no">No</label><br/>
          <input type="radio" name="first_submission" id="first_submission_yes" value="true" aria-describedby="first-submission-hint" /><label for="first_submission_yes">Yes, this is our first submission</label>
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Is your company registered in Systems Award Management (SAM.gov) and assigned a current Commercial and Government Entity (CAGE) code?</legend>
            <div class="fieldset-fields">
          <div class="full">
          <input type="radio" name="has_cage_code" id="has_cage_code_no" value="false" v-model="cageCode" /><label for="has_cage_code_no">No</label><br/>
          <input type="radio" name="has_cage_code" id="has_cage_code_yes" value="true" v-model="cageCode" /><label for="has_cage_code_yes">Yes, we have a CAGE code.</label>
          </div>
          <div class="half" v-if="cageCode === 'true'">
            <label for="cage_code">CAGE Code</label>
            <p id="cage-hint" class="field-hint">5 characters.</p>
            <input type="text" name="cage_code" id="cage_code" placeholder="5 Digit CAGE Code" maxlength="5" pattern="[a-zA-Z0-9]{1,10}" aria-describedby="cage-hint" />
          </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Solution Brief</legend>
            <div class="fieldset-fields">
          <div class="full">
          <p id="brief-hint">Solution briefs must be saved as a <strong>PDF that is 10MB or smaller</strong>.
            <span v-if="aoi.u_project_type !== '4022 OT - CLASS ACT'">Papers should be approximately 5 or fewer pages and slide decks should be approximately 15 or fewer slides.</span></p>
          </div>
          <div class="half">
            <label for="solution_title" class="is-required">Solution Brief Title</label>
            <input type="text" name="solution_title" id="solution_title" placeholder="Enter Solution Brief Title" maxlength="40" required />
          </div>
          <div class="half upload lightblue">
            <label for="solution_brief_upload" class="is-required">Upload one solution brief</label>
            <input type="file" ref="file" name="solution_brief_upload" id="solution_brief_upload" accept="application/pdf" aria-describedby="brief-hint file-error" :aria-invalid="fileError ? 'true' : 'false'" required />
            <span id="file-error" class="error-text" :class="{ 'is-visible': fileError }">{{ fileError }}</span>
          </div>

          <div class="full">
            <p id="cui-statement">I certify that this submission contains no data designated <strong>higher than</strong> "Controlled Unclassified Information" (CUI). Submissions with CUI and "FOUO" material may be accepted.</p>
            <p><input type="checkbox" name="user_certify" id="user_certify" value="yes" required aria-describedby="cui-statement" />
            <label for="user_certify">I certify</label>
            </p>

            <hr/>

            <p id="section-889-statement">Any agreement awarded off of this solicitation will include language requiring your company to confirm compliance with Section 889 of the John S. McCain National Defense Authorization Act for Fiscal Year 2019 (Pub. L. 115-232). If you are not able to comply with the law, the Government may not be able to award the agreement.</p>
            <p><input type="checkbox" name="user_understand" id="user_understand" value="yes" required aria-describedby="section-889-statement" />
            <label for="user_understand">I understand</label>
            </p>
          </div>

          <div class="full">
            <p><button type="submit" class="button aoi" id="submitButton">Submit Your Solution</button></p>
          </div>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
    
    <!--
    <section class="commercial-companies">
      <BaseSection v-if="whatsNext" :fields="whatsNext.fields" :typename="whatsNext.sys.contentType.sys.id" />
    </section>
-->

<section class="commercial-companies"><section class="we-work-with-you"><!----> <div class="row"><!----> <div class="richtext"><h2>We Work With You</h2><p>If we think there’s a good match between your solution and our DoD partners, we’ll invite you to provide us with a full proposal — this is the beginning of negotiating all the terms and conditions of a proposed prototype contract.</p><p>After a successful prototype, the relationship can continue and even grow, as your company and any interested DoD entity can easily enter into follow-on contracts.</p><h4>Our Process</h4><ol><li><p>We solicit commercial solutions that address current needs of our DoD partners. (View all <a href="https://www.diu.mil/work-with-us/open-solicitations" target="_blank" rel="noreferrer">open solicitations</a> and <a href="https://nsin.mil/challenges/" target="_blank" rel="noreferrer">challenges</a>.</p></li><li><p>You send us a short brief about your solution. </p></li><li><p>We’ll get back to you within 30 days if we’re interested in learning more through a pitch. If we're not interested, we'll strive to let you know ASAP.</p></li></ol><p></p></div></div></section></section>
  </main>
</template>

<script setup>
const route = useRoute()
const site = useSiteData()
const pageMeta = computed(() => site.pageMeta.value)
const aois = computed(() => site.aois.value || [])

const aoiMatch = site.search(route.params.submission)[0]
if (!aoiMatch) {
  throw createError({ statusCode: 404, message: 'This Submission Solution Opportunity has closed and is no longer available.' })
}
const aoi = computed(() => aoiMatch)

const companyHeadquartersDifferent = ref('false')
const parentCompany = ref('false')
const cageCode = ref('false')
const formStatus = ref('')
const fileError = ref('')
const uuid = ref(crypto.randomUUID())
const country = ref('')
const region = ref('')
const hq_country = ref('')
const hq_region = ref('')
const parent_country = ref('')
const parent_region = ref('')
const form = ref(null)
const file = ref(null)

useHead({
  title: () => 'DIU Submission - ' + aoi.value.u_aoi_title,
  meta: [
    { name: 'description', content: 'Submit your commercial solution to this national security challenge' },
    { property: 'og:title', content: () => 'DIU Submission Opportunity - ' + aoi.value.u_aoi_title },
    { property: 'og:description', content: 'Submit your commercial solution to this national security challenge' },
    { property: 'og:image', content: () => pageMeta.value.shareImage },
    { name: 'twitter:description', content: 'Submit your commercial solution to this national security challenge' },
    { name: 'twitter:image', content: () => pageMeta.value.shareImage }
  ],
  style: [
    {
      innerHTML: 'html { scroll-behavior: auto !important; }',
      type: 'text/css'
    }
  ]
})

const aoiLabel = computed(() => {
  if (aoi.value.show_scores === true) {
    var scoreArray = []
    if (aoi.value.u_CCMD) scoreArray.push(Number(aoi.value.u_CCMD))
    if (aoi.value.u_CONGRESS) scoreArray.push(Number(aoi.value.u_CONGRESS))
    if (aoi.value.u_OSD_JS) scoreArray.push(Number(aoi.value.u_OSD_JS))
    if (aoi.value.u_OTHER_AGENCIES) scoreArray.push(Number(aoi.value.u_OTHER_AGENCIES))
    if (aoi.value.u_SERVICES) scoreArray.push(Number(aoi.value.u_SERVICES))

    var labelArray = ['', 'early', 'moderate', 'average', 'strong', 'significant']

    return labelArray[Math.round(scoreArray.reduce((a, b) => a + b, 0) / scoreArray.length)]
  } else {
    return ''
  }
})

function showStatus (message) {
  formStatus.value = message
  nextTick(() => {
    const status = document.getElementById('solution-form-status')
    if (status) {
      status.focus()
    }
  })
}

function submissionStatusParams (uuidVal, success, message) {
  return {
    uuid: uuidVal,
    email: document.getElementById('submitter_email').value,
    submitter_name: document.getElementById('submitter_first_name').value + ' ' + document.getElementById('submitter_last_name').value,
    sys_id: document.getElementById('sys_id').value,
    company_name: document.getElementById('company_name').value,
    company_country: document.getElementById('company_country').value,
    company_state: document.getElementById('company_state').value,
    contact_email: document.getElementById('contact_email').value,
    aoi_title: document.getElementById('aoi_title').value,
    submission_title: document.getElementById('solution_title').value,
    success,
    message
  }
}

async function onSubmit (e) {
  const submitButton = document.getElementById('submitButton')
  const setSubmitting = (isSubmitting) => {
    submitButton.disabled = isSubmitting
    submitButton.textContent = isSubmitting ? 'Submitting Your Solution...' : 'Submit Your Solution'
  }

  fileError.value = ''
  formStatus.value = ''

  if (!form.value.reportValidity()) {
    return
  }

  e.preventDefault()

  const formData = new FormData(form.value)

  const uploadFile = file.value.files[0]
  formData.append('file_size', uploadFile.size)
  formData.append('file_name', uploadFile.name)
  formData.append('file_type', uploadFile.type)

  const submissionUuid = uuid.value

  if (Math.round((uploadFile.size / 1024)) > 10342) {
    fileError.value = 'This file is too large. The maximum size is 10 MB.'
    nextTick(() => {
      const input = document.getElementById('solution_brief_upload')
      if (input) {
        input.focus()
      }
    })
    return false
  }

  setSubmitting(true)

  const killList = 'josuekimuanga8@gmail.com'

  $fetch('https://zwnosmt6xe.execute-api.us-gov-west-1.amazonaws.com/send-submission-status', {
    query: submissionStatusParams(
      submissionUuid,
      document.getElementById('submitter_email').value === killList ? 'KILLED' : 'Started',
      document.getElementById('submitter_email').value === killList ? 'Submission Killed, submitter on the no-allow list' : 'Submission Started'
    )
  })

  if (document.getElementById('submitter_email').value === killList) {
    window.location.href = '/work-with-us/thank-you-commercial'
  }

  try {
    const openRes = await $fetch('https://fhopso2o38.execute-api.us-gov-west-1.amazonaws.com/DIUisOpenAOISF')
    var isOpenAOI = openRes.body.result.find(({ number }) => number === aoi.value.number) !== undefined

    if (isOpenAOI === false) {
      $fetch('https://zwnosmt6xe.execute-api.us-gov-west-1.amazonaws.com/send-submission-status', {
        query: submissionStatusParams(submissionUuid, 'Error', 'Submission Closed before user could submit')
      })

      showError({ statusCode: 404, message: 'This Submission Solution Opportunity has closed.' })
      return
    }

    let res
    try {
      res = await $fetch.raw('https://api.scanner.lastwall.com/v1/submission', {
        method: 'POST',
        body: formData
      })
    } catch (error) {
      $fetch('https://zwnosmt6xe.execute-api.us-gov-west-1.amazonaws.com/send-submission-status', {
        query: submissionStatusParams(submissionUuid, 'Error', 'Submission Error going to LastWall ' + error.message)
      })

      showStatus('Error submitting. ' + error.message)
      setSubmitting(false)
      return
    }

    if (res.status === 200) {
      $fetch('https://zwnosmt6xe.execute-api.us-gov-west-1.amazonaws.com/send-submission-status', {
        query: submissionStatusParams(submissionUuid, 'Success', 'Submission submitted to LastWall')
      })

      window.location.href = '/work-with-us/thank-you-commercial'
    } else {
      $fetch('https://zwnosmt6xe.execute-api.us-gov-west-1.amazonaws.com/send-submission-status', {
        query: submissionStatusParams(submissionUuid, 'Error', 'Submission Failed on return from LastWall ' + (res._data?.message || res.statusText))
      })

      showStatus('Your submission failed to send. Please try again.')
      setSubmitting(false)
    }
  } catch (error) {
    console.log(error)

    $fetch('https://zwnosmt6xe.execute-api.us-gov-west-1.amazonaws.com/send-submission-status', {
      query: submissionStatusParams(submissionUuid, 'Error', 'Error from SalesForce checking to see if submission is still open')
    })

    showError({ statusCode: 404, message: 'Our submission network is experiencing issues, please try later.' })
  }
}

function formatTimeDate (date) {
  var fd = new Date(date)
  var monthArray = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
  return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}

onMounted(() => {
  nextTick(() => {
    setTimeout(function () {
      document.getElementsByTagName('header')[0].classList.add('loaded')
    }, 250)
  })
})

onBeforeUnmount(() => {
  document.getElementsByTagName('header')[0].classList.remove('loaded')
})
</script>

<style scoped>
#submission_form > fieldset {
    border: 0;
    margin: 0 0 0.5rem;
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
    max-width: 52rem;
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

#submission_form label.is-required::after {
    content: "\00a0*";
    color: #020c0f;
}

#submission_form input:not([type="radio"]):not([type="checkbox"]):not([type="file"]):not([type="hidden"]),
#submission_form select {
    color: #020c0f;
    background-color: #fff;
    border: 1px solid #3e5158;
}

#submission_form input::placeholder {
    color: #3e5158;
    opacity: 1;
}

#submission_form .field-hint,
#submission_form #brief-hint,
#submission_form #cui-statement,
#submission_form #section-889-statement {
    color: #020c0f;
    max-width: 52rem;
    margin: 0.35rem 0 0.75rem;
    font-size: 1rem;
    line-height: 1.5;
}

#submission_form .error-text.is-visible {
    display: block;
    margin: 0.35rem 0 0;
    color: #9b1c1c;
    font-weight: 700;
}

#submission_form button.aoi::after,
#submission_form button.aoi:disabled::after {
    content: none;
}

#submission_form a:focus-visible,
#submission_form button:focus-visible,
#submission_form input:focus-visible,
#submission_form select:focus-visible {
    outline: 3px solid #020c0f;
    outline-offset: 2px;
}
</style>