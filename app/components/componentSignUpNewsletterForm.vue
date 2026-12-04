<template>
    <section class="component signup-form lightblue">
        <a name="stay-up-to-date" id="stay-up-to-date"></a>
        <div class="row" v-if="fields.leadText">
            <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
        </div>

        <div class="row">
            <h2 style="display:none;" id="helper-text">Let's finish signing up!</h2>
            <h5>Please fill out the following form to receive our newsletter - *required</h5>
        </div>
        
        <div id="signup">
            <div class="row">
                <form ref="form" class="signup_form" id="signup_form" @submit="onSubmit" novalidate>

                    <h6>Tell us about yourself</h6>
                    <div class="third">
                        <label for="first_name">First Name<span>*</span></label>
                        <input id="first_name" name="first_name" type="text" placeholder="First Name" required />
                        <span class="error-text">Please enter your first name</span>
                    </div>
                    <div class="third">
                        <label for="last_name">Last Name<span>*</span></label>
                        <input id="last_name" name="last_name" type="text" placeholder="Last Name" required />
                        <span class="error-text">Please enter your last name</span>
                    </div>

                    <div class="third">
                        <label for="email">Email Address<span>*</span></label>
                        <input id="email" name="email" type="email" placeholder="Email" required />
                        <span class="error-text">Please enter a valid email address</span>
                    </div>
<!--
                    <div class="break"></div>
                    <h6>Tell us about your company</h6>

                    <div class="half">
                        <label for="company">Organization or Company Name<span>*</span></label>
                        <input id="company" name="company" type="text" placeholder="Name" required />
                        <span class="error-text">Please enter your organization or company name</span>
                    </div>

                    <div class="half">
                        <label for="url">Company Website</label>
                        <input id="url" name="url" type="url" placeholder="https://example.com"/>
                        <span class="error-text">Urls should be a valid address (https://example.com)</span>
                    </div>

                    <div class="break"></div>
                    
                    <div class="half">
                        <label for="00N83000000X2qX">Which technology area most closely aligns with your company?<span>*</span></label>
                        <select id="00N83000000X2qX" name="00N83000000X2qX" required v-model="selectedTech">
                            <option value="" disabled>Choose a technology area</option>
                            <option value="Artificial Intelligence">Artificial Intelligence</option>
                            <option value="Autonomy">Autonomy</option>
                            <option value="Cyber and Telecom">Cyber and Telecom</option>
                            <option value="Emerging Technology">Emerging Technology</option>
                            <option value="Energy">Energy</option>
                            <option value="Human Systems">Human Systems</option>
                            <option value="Space">Space</option>
                        </select>
                        <span class="error-text">Please select a technology area</span>
                    </div>

                    <div class="half">
                        <label for="00N83000000X2qc">Which technology sub area most closely aligns with your company?<span>*</span></label>
                        <select id="00N83000000X2qc" name="00N83000000X2qc" title="Technology Vertical" required>
                            <option value="">Choose a technology sub area</option>
                            <option value="Anomaly Detection" v-if="selectedTech === 'Artificial Intelligence'">Anomaly Detection</option>
                            <option value="Computer Vision" v-if="selectedTech === 'Artificial Intelligence'">Computer Vision</option>
                            <option value="Forecasting, Planning &amp; Optimization" v-if="selectedTech === 'Artificial Intelligence'">Forecasting, Planning &amp; Optimization</option>
                            <option value="Infrastructure" v-if="selectedTech === 'Artificial Intelligence'">Infrastructure</option>
                            <option value="Operational Decision Support" v-if="selectedTech === 'Artificial Intelligence'">Operational Decision Support</option>
                            <option value="Defense &amp; Threat Protection (e.g., CUAS, CUUV)" v-if="selectedTech === 'Autonomy'">Defense &amp; Threat Protection (e.g., CUAS, CUUV)</option>
                            <option value="Ground Autonomous Systems" v-if="selectedTech === 'Autonomy'">Ground Autonomous Systems</option>
                            <option value="Maritime Autonomous Systems" v-if="selectedTech === 'Autonomy'">Maritime Autonomous Systems</option>
                            <option value="Multiplayer Gaming" v-if="selectedTech === 'Autonomy'">Multiplayer Gaming</option>
                            <option value="Software, Protocols &amp; Architecture" v-if="selectedTech === 'Autonomy'">Software, Protocols &amp; Architecture</option>
                            <option value="Uncrewed Aerial Systems (UAS)" v-if="selectedTech === 'Autonomy'">Uncrewed Aerial Systems (UAS)</option>
                            <option value="Virtual, Augmented or Mixed Reality" v-if="selectedTech === 'Autonomy'">Virtual, Augmented or Mixed Reality</option>
                            <option value="Advanced Tactical Communications" v-if="selectedTech === 'Cyber and Telecom'">Advanced Tactical Communications</option>
                            <option value="Cyber Warfare Operations" v-if="selectedTech === 'Cyber and Telecom'">Cyber Warfare Operations</option>
                            <option value="Communications Software and Devices" v-if="selectedTech === 'Cyber and Telecom'">Communications Software and Devices</option>
                            <option value="Enterprise IT Security Modernization" v-if="selectedTech === 'Cyber and Telecom'">Enterprise IT Security Modernization</option>
                            <option value="RF Signal Detection" v-if="selectedTech === 'Cyber and Telecom'">RF Signal Detection</option>
                            <option value="Advanced Fabrics" v-if="selectedTech === 'Emerging Technology'">Advanced Fabrics</option>
                            <option value="Advanced Semiconductors &amp; Photonic ICs" v-if="selectedTech === 'Emerging Technology'">Advanced Semiconductors &amp; Photonic ICs</option>
                            <option value="Hypersonic Platforms and Enabling Tech" v-if="selectedTech === 'Emerging Technology'">Hypersonic Platforms and Enabling Tech</option>
                            <option value="Manufacturing and Supply Chain (e.g., Advanced Mfg., Digital Eng.)" v-if="selectedTech === 'Emerging Technology'">Manufacturing and Supply Chain (e.g., Advanced Mfg., Digital Eng.)</option>
                            <option value="Quantum Sensing for PNT / ISR" v-if="selectedTech === 'Emerging Technology'">Quantum Sensing for PNT / ISR</option>
                            <option value="Installation Resilience &amp; Infrastructure" v-if="selectedTech === 'Energy'">Installation Resilience &amp; Infrastructure</option>
                            <option value="Operational Energy" v-if="selectedTech === 'Energy'">Operational Energy</option>
                            <option value="Biotech (Therapeutics, Medical Devices)" v-if="selectedTech === 'Human Systems'">Biotech (Therapeutics, Medical Devices)</option>
                            <option value="Blood Products" v-if="selectedTech === 'Human Systems'">Blood Products</option>
                            <option value="Clinical and Battlefield Medicine" v-if="selectedTech === 'Human Systems'">Clinical and Battlefield Medicine</option>
                            <option value="Diagnostics" v-if="selectedTech === 'Human Systems'">Diagnostics</option>
                            <option value="Healthcare Enterprise (Digital Health, Backend Management of Health Data)" v-if="selectedTech === 'Human Systems'">Healthcare Enterprise (Digital Health, Backend Management of Health Data)</option>
                            <option value="Remote Workforce Enablement" v-if="selectedTech === 'Human Systems'">Remote Workforce Enablement</option>
                            <option value="Speech Interpretation and Translation" v-if="selectedTech === 'Human Systems'">Speech Interpretation and Translation</option>
                            <option value="Synthetic Biology" v-if="selectedTech === 'Human Systems'">Synthetic Biology</option>
                            <option value="Wearables" v-if="selectedTech === 'Human Systems'">Wearables</option>
                            <option value="Communications" v-if="selectedTech === 'Space'">Communications</option>
                            <option value="Ground Infrastructure" v-if="selectedTech === 'Space'">Ground Infrastructure</option>
                            <option value="Launch" v-if="selectedTech === 'Space'">Launch</option>
                            <option value="Lunar" v-if="selectedTech === 'Space'">Lunar</option>
                            <option value="On-orbit Servicing, Assembly &amp; Manufacturing" v-if="selectedTech === 'Space'">On-orbit Servicing, Assembly &amp; Manufacturing</option>
                            <option value="Position, Navigation &amp; Timing" v-if="selectedTech === 'Space'">Position, Navigation &amp; Timing</option>
                            <option value="Power &amp; Propulsion" v-if="selectedTech === 'Space'">Power &amp; Propulsion</option>
                            <option value="Remote Sensing" v-if="selectedTech === 'Space'">Remote Sensing</option>
                            <option value="Satellite Buses and Components" v-if="selectedTech === 'Space'">Satellite Buses and Components</option>
                            <option value="Other" v-if="selectedTech !== ''">Other</option>
                        </select>
                        <span class="error-text">Please select a technology sub area</span>
                    </div>
                -->
                    <div class="break"></div>

                    <div class="half">
                        <h5>I would like to receive the following types of emails</h5>
                        <h6>&check; Check all that apply</h6>
                        <div>
                        <input type="checkbox" name="newsletter" id="newsletter" value="77d6be6e-e01b-4cc9-9383-3d68a4aaf165" checked data-lists/>
                        <label for="newsletter">Quarterly Newsletter</label>
                        </div>
                        <div>
                        <input type="checkbox" name="new_solications" id="new_solications" value="058bfd6f-9183-412c-b40b-a781fe336e03" checked data-lists/>
                        <label for="new_solications">New Solicitation Notifications</label>
                        </div>
                    </div>
                    <div class="half">
                        <h5>I am interested in the following technology areas</h5>
                        <h6>&check; Check any that apply</h6>
                        <div>
                        <input type="checkbox" id="Artificial_Intelligence" name="Artificial_Intelligence" value="Artificial_Intelligence" data-interests>
                        <label for="Artificial_Intelligence">Artificial Intelligence</label>
                        </div>
                        <div>
                        <input type="checkbox" name="Autonomy" id="Autonomy" value="Autonomy" data-interests>
                        <label for="Autonomy">Autonomy</label>
                        </div>
                        <div>
                        <input type="checkbox" name="Cyber_and_Telecom" id="Cyber_and_Telecom" value="Cyber_and_Telecom" data-interests>
                        <label for="Cyber_and_Telecom">Cyber and Telecom</label>
                        </div>
                        <div>
                        <input type="checkbox" name="Emerging_Technology" id="Emerging_Technology" value="Emerging_Technology" data-interests>
                        <label for="Emerging_Technology">Emerging Technology</label>
                        </div>
                        <div>
                        <input type="checkbox"  id="Energy" name="Energy" value="Energy" data-interests>
                        <label for="Energy">Energy</label>
                        </div>
                        <div>
                        <input type="checkbox" name="Human_Systems" id="Human_Systems" value="Human_Systems" data-interests>
                        <label for="Human_Systems">Human Systems</label>
                        </div>
                        <div>
                        <input type="checkbox" name="NSIN" id="NSIN" value="NSIN" data-interests>
                        <label for="NSIN">National Security Innovation Capital</label>
                        </div>
                        <div>
                        <input type="checkbox" name="Space" id="Space" value="Space" data-interests>
                        <label for="Space">Space</label>
                        </div>
                    </div>

                    <div class="full">
                        <button id="submitButton" type="submit" class="button signup"></button>
                    </div>
                    
                </form>
            </div>
        </div>
    </section>
</template>

<script setup>
defineProps(['fields'])

const selectedTech = ref('')

onMounted(() => {
        const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);

        if (urlParams.get('name')) {
            document.getElementById("helper-text").style.display = 'block';
            window.setTimeout(function() { 
                window.scrollTo(0,230) 
            }, 1000);

            var names = urlParams.get('name').split(' ');
            document.getElementById("first_name").value = names[0];
            if (names.length >= 2) document.getElementById("last_name").value = names.slice(1).toString().replace(/,/g, ' ');
        }

        // Create a new URLSearchParams with all the keys lower case for checkboxes
        const newParams = new URLSearchParams(
            Array.from(urlParams, ([key, value]) => [key.toLowerCase(), value])
        );

        if (newParams.has("human-systems")) {
            document.getElementById("Human_Systems").checked = true;
        }

        if (newParams.has("ai") || newParams.has("artificial-Intelligence")) {
            document.getElementById("Artifical_Intelligence").checked = true;
        }

        if (newParams.has("autonomy")) {
            document.getElementById("Autonomy").checked = true;
        }

        if (newParams.has("cyber-and-telcom")) {
            document.getElementById("Cyber_and_Telecom").checked = true;
        }

        if (newParams.has("emerging-technology")) {
            document.getElementById("Emerging_Technology").checked = true;
        }

        if (newParams.has("energy")) {
            document.getElementById("Energy").checked = true;
        }

        if (newParams.has("nsic")) {
            document.getElementById("NISC").checked = true;
        }

        if (newParams.has("space")) {
            document.getElementById("Space").checked = true;
        }

        if (urlParams.get('email')) document.getElementById("email").value = urlParams.get('email');
        
        /*
        if (document.referrer.includes("jmad") || window.location.pathname.includes("jmad")) { 
            document.getElementById("00N83000000VIy4").checked = true;
            document.getElementById("00Nt00000018K2I").checked = false;
            document.getElementById("00Nt00000018K2D").checked = false;
            document.getElementById("00N83000000VR1I").checked = false;
        }

        if (document.referrer.includes("replicator") || window.location.pathname.includes("replicator")) {
            document.getElementById("00N83000000VR1I").checked = true;
            document.getElementById("00Nt00000018K2I").checked = false;
            document.getElementById("00Nt00000018K2D").checked = false;
            document.getElementById("00N83000000VIy4").checked = false;
        }
        */
})

const form = ref(null)

async function onSubmit (e) {
            e.preventDefault();

            const uuid = crypto.randomUUID();
            const formData = new FormData(form.value);

            //ui show progress
            var submitButton = document.getElementById('submitButton');
            submitButton.disabled = true;

            //remove all error messages
            var allelements = document.querySelectorAll(".form-error")
            for (var i = 0, element; element = allelements[i++];) {
                element.classList.remove("form-error");
            }

            //kill if form is not done
            var elements = document.getElementById("signup_form").querySelectorAll("[required]")
            for (var i = 0, element; element = elements[i++];) {
                if (!element.value) {
                    //alert('all required fields must be completed');
                    //element.setCustomValidity("This field cannot be left blank!");
                    element.classList.add("form-error");
                    document.getElementById("submitButton").disabled = false;
                    element.scrollIntoView({ behavior: "smooth", block: "center" });
                    return false;
                }
            }

            //if the email field is not an email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(document.getElementById("email").value)) {
                document.getElementById("email").classList.add("form-error");
                document.getElementById("submitButton").disabled = false;
                document.getElementById("email").scrollIntoView({ behavior: "smooth", block: "center" });
                return false;
            }

            //if the website url is filled out but not a valid url to scan
            /*
            const isValidUrl = urlString=> {
                var urlPattern = new RegExp('^(https?:\\/\\/)?'+ // validate protocol
                    '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|'+ // validate domain name
                    '((\\d{1,3}\\.){3}\\d{1,3}))'+ // validate OR ip (v4) address
                    '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*'+ // validate port and path
                    '(\\?[;&a-z\\d%_.~+=-]*)?'+ // validate query string
                    '(\\#[-a-z\\d_]*)?$','i'); // validate fragment locator
                return !!urlPattern.test(urlString);
            }
                
            const isValidProtocol = urlString=> {
                let url;
                try { 
                    url =new URL(urlString); 
                }
                catch(e){ 
                    return false; 
                }
                return url.protocol === "https:";
            }

            //trim the URL just in case there is a trailing whitespace and check for validity
            if (document.getElementById("url").value !== "" && isValidUrl(document.getElementById("url").value) === false) {
                document.getElementById("url").classList.add("form-error");
                document.getElementById("submitButton").disabled = false;
                document.getElementById("url").scrollIntoView({ behavior: "smooth", block: "center" });
                return false;
            }

            //fix any urls that are missing proper protocol
            if (document.getElementById("url").value !== "" && isValidProtocol(document.getElementById("url").value) === false) {
                document.getElementById("url").value = "https://"+document.getElementById("url").value;
            }
            */
            
            /*
            grecaptcha.execute("6Lc6wbcZAAAAAF70tE3O9C4tII3Jomq_uqmJgrMx").then(function(token) {
                
                axios.get("https://np28v4azx2.execute-api.us-gov-west-1.amazonaws.com/isHumanAPI",
                { 
                    params: {
                        token: token
                    }
                }).catch(function (error) {
                    //to do send error
                    console.log('CONTACT FORM ERROR');
                    console.log(error);
                    alert('Sorry, but, you appear to not be human, at least to Google anyway.')
                }).then(function (res) {
                    console.log('CONTACT FORM OK TO SEND... SENDING');
                    if (res.data.body && res.data.body.success === true && res.data.body.score >= 0.7) {

                    } else {
                        submitButton.disabled = false;
                        alert('Sorry, Google thinks you are not human.');
                    }

                });
            });
            */

            //build the url to post
            // /email/lists/first name/last name/company name/tagged interests/alt email
            var buildURL = document.getElementById("email").value;
            let listsList = document.querySelectorAll('[data-lists]:checked');
            let lists = [];
            listsList.forEach(function(list) {
            lists.push(list.value);
            });

            buildURL += '/'+lists;

            let interestList = document.querySelectorAll('[data-interests]:checked');
            let interests = [];

            interestList.forEach(function(interest) {
                interests.push(interest.value)
            });

            if (document.getElementById("first_name").value !== '') buildURL += '/'+document.getElementById("first_name").value;
            if (document.getElementById("last_name").value !== '') buildURL += '/'+document.getElementById("last_name").value;
            //if (document.getElementById("company").value !== '') buildURL += '/'+document.getElementById("company").value;
            if (interests.length >= 1) buildURL += '/'+interests;
            // if (document.getElementById("alt_email").value !== '') buildURL += '/'+document.getElementById("alt_email").value;
            
            //set up the lead to post
            let params = {
                id: uuid,
            }
            for (const [key, value] of formData.entries()) {
                Object.assign(params, { [key]: value });
            }
            
            try {
                const addSub = $fetch.raw('/api/addsubscriber/' + buildURL)
                //var addLead = $fetch("https://1qx1i4up00.execute-api.us-gov-west-1.amazonaws.com/default", {headers: { "Content-Type": "application/json" }, query: params });
                
                Promise.all([addSub]).then(function(results) {
                    console.log(results);
                    if (results[0].status === 200) {
                        //if (document.getElementById("url").value !== "") scanURL(document.getElementById("url").value, 'company_website_scan_status');
                        //else window.location.href = '/thank-you-for-signing-up';
                        window.location.href = '/thank-you-for-signing-up';
                    } else {
                        window.location.href = '/thank-you-for-signing-up';
                    }
                });
            } 
                catch(error) {
                //dont worry about it, just send along
                window.location.href = '/thank-you-for-signing-up';
            }

            async function scanURL(url, column) {
                //https://l9x0mwjukb.execute-api.us-gov-west-1.amazonaws.com/default/Lastwall_Api_Scanner
                try {
                    const res = await $fetch.raw('https://l9x0mwjukb.execute-api.us-gov-west-1.amazonaws.com/default/Lastwall_Api_Scanner', 
                    {
                        query: {
                            scan_url: url,
                            scan_column: column,
                            record_id: uuid
                        }
                    });

                    if (res.status === 200) {
                        window.location.href = '/thank-you-for-signing-up';
                    } else {
                        //dont do anything here, no biggy, we can just scan later manually if we need to
                        window.location.href = '/thank-you-for-signing-up';
                    }
                } catch (error) {
                    //dont do anything here, no biggy, we can just scan later manually if we need to
                    window.location.href = '/thank-you-for-signing-up';
                }
            }
        }
</script>