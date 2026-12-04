<template>
    <section class="component signup-form lightblue">
        <div class="row" v-if="fields.leadText">
            <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
        </div>
        
        <div id="signup">
            <div class="row">
                <form ref="form" class="signup_form" id="submission_form" @submit="onSubmit" enctype="multipart/form-data" novalidate>
                    <input type="hidden" id="recordType" name="recordType" :value="fields.variables.recordType" />
                    <input type="hidden" id="thankyoupage" name="thankyoupage" :value="fields.variables.thankYouPage" />

                    <h6>Tell us about yourself</h6>
                    <div class="half">
                        <label for="salutation">Salutation</label>
                        <select  id="salutation" name="salutation">
                            <option value="">None</option>
                            <option value="Mr.">Mr.</option>
                            <option value="Ms.">Ms.</option>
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
                        <label for="first_name">First Name<span>*</span></label>
                        <input id="first_name" name="first_name" type="text" placeholder="First Name" required />
                        <span class="error-text">Please enter your first name</span>
                    </div>
                    <div class="half">
                        <label for="last_name">Last Name<span>*</span></label>
                        <input id="last_name" name="last_name" type="text" placeholder="Last Name" required />
                        <span class="error-text">Please enter your last name</span>
                    </div>
                    <div class="half">
                        <label for="email">Email Address<span>*</span></label>
                        <input id="email" name="email" type="email" placeholder="Email" required />
                        <span class="error-text">Please enter a valid email address</span>
                    </div>

                    <div class="break"></div>

                    <h6>Tell us about your company</h6>
                    <div class="half">
                        <label for="company">Organization or Company Name<span>*</span></label>
                        <input id="company" name="company" type="text" placeholder="Organization or Company Name" required />
                        <span class="error-text">Please enter your organization or company name</span>
                    </div>
                    <div class="half">
                        <label for="url">Company Website</label>
                        <input id="url" name="url" type="url" placeholder="https://example.com"/>
                        <span class="error-text">Urls should be a valid address (https://example.com)</span>
                    </div>
                    <div class="half">
                        <label for="street">Street Address<span>*</span></label>
                        <input type="text" id="street" name="street" placeholder="Company Street Address" required />
                        <span class="error-text">Please enter an address</span>
                    </div>

                    <div class="forth">
                        <label for="country">Country<span>*</span></label>
                        
                        <country-select v-model="country" :country="country" topCountry="US" id="country" name="country" required />
                        
                        <span class="error-text">Please select a country</span>
                    </div>
                    <div class="forth">
                        <label for="state">State / Region<span>*</span></label>
                        
                        <region-select v-model="region" :country="country" :region="region" name="state" id="state" placeholder="State / Province / Region" required />
                        
                        <span class="error-text">Please select a state / region</span>
                    </div>
                    <div class="forth">
                        <label for="city">Company City<span>*</span></label>
                        <input type="text" name="city" id="city" placeholder="City" required/>
                        <span class="error-text">Please enter a city</span>
                    </div>
                    <div class="forth">
                        <label for="zip">Company Postal Code<span>*</span></label>
                        <input type="text" name="zip" id="zip" placeholder="Postal / Zip Code" required />
                        <span class="error-text">Please enter a postal code</span>
                    </div> 

                    <div class="break"></div>
                    <div class="half">
                        <label for="00N83000000X2qb">Does your company have a Unique Entity ID (UED)?</label>
                        <input id="00N83000000X2qb" name="00N83000000X2qb" placeholder="Unique Entity ID" type="text" />
                    </div>

                    <div class="half">
                        <label for="00N83000000X2qb">Does your company have a CAGE code?</label>
                        <input id="00Ncr0000024ubx" name="00Ncr0000024ubx" placeholder="CAGE Code" type="text" />
                    </div>
                    
                    <div class="half" v-if="fields.variables.recordType === '012cr000002VleD'">
                        <label for="00Ncr000001bhev">Which technology category most closely aligns with your solution?<span>*</span></label>
                        <select id="00Ncr000001bhev" name="00Ncr000001bhev" required>
                            <option value="" disabled selected>Choose a solution category</option>
                            <option value="Parts Production: Large-Format Metal Additive">Parts Production: Large-Format Metal Additive</option>
                            <option value="Parts Production: Small-Format Metal Additive">Parts Production: Small-Format Metal Additive</option>
                            <option value="Parts Production: Composite or Ceramic Additive">Parts Production: Composite or Ceramic Additive</option>
                            <option value="Parts Production: Automated Metal Machining and Forming">Parts Production: Automated Metal Machining and Forming</option>
                            <option value="Automated and Advanced Post-Processing">Automated and Advanced Post-Processing</option>
                            <option value="3D-Printed Tooling">3D-Printed Tooling</option>
                        </select>
                        <span class="error-text">Please select a solution category</span>
                    </div>

                    <div class="break"></div>

                    <div class="half">
                        <h6>Upload your submission <small>(PDF and PPT only, max size 5.0mb)</small></h6>
                        <input type="file" ref="file" id="upload_file" @change="checkFile" accept=".ppt,.pptx,.pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/pdf" value="Upload Doc" />
                        <span class="error-text" id="file-error-text"></span>
                    </div>

                    <div class="full">
                        <div style="visibility:hidden; position:absolute; left: -5000px; padding:1rem; margin-right: 20px; background-color:white; display: inline-block;">
                            <label for="SF_OID__c">You're Human Right?</label>
                            <input type="checkbox" name="SF_OID__c" id="SF_OID__c" />
                        </div>
                        <button id="submitButton" type="submit" class="button submitSolution"></button>
                        <div class="waitalert">
                            <div>
                                <h3>Submitting</h3>
                                <p>DO NOT close this window or hit the back button!</p>
                                <p>This will take a moment</p>
                            </div>
                        </div>

                    </div>                    
                </form>
            </div>
        </div>
    </section>
</template>

<script setup>
defineProps(['fields'])

const country = ref('')
const region = ref('')
const hq_country = ref('')
const hq_region = ref('')
const parent_country = ref('')
const parent_region = ref('')
const form = ref(null)

function checkFile(event) {
            let file = event.target.files[0];
            document.getElementById("upload_file").classList.remove("form-error");

            //kill if doc is too big or wrong type
            if (file) {
                const fileSizeInBytes = file.size;
                const fileSizeInKB = fileSizeInBytes / 1024;
                const fileSizeInMB = fileSizeInKB / 1024;
                const fileType = file.type;
                const allowedTypes = ['application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/pdf'];

                //console.log('File Size (Bytes):', fileSizeInBytes);
                //console.log('File Size (KB):', fileSizeInKB);
                //console.log('File Size (MB):', fileSizeInMB);

                if (fileSizeInMB >= 5) {
                    document.getElementById("file-error-text").innerText = "File ("+ Math.round(fileSizeInMB * 10) / 10 +"MB) is larger than 5.0MB";
                    document.getElementById("upload_file").classList.add("form-error");
                    document.getElementById("upload_file").value = ''; 
                }

                if (!allowedTypes.includes(fileType)) {
                    document.getElementById("file-error-text").innerText = "File is wrong type. PPT and PDF only";
                    document.getElementById("upload_file").classList.add("form-error");
                    document.getElementById("upload_file").value = ''; 
                }

                //deeper dive into mimetype of file
                var fileReader = new FileReader();
                fileReader.onloadend = function(e) {
                    var arr = (new Uint8Array(e.target.result)).subarray(0, 4);
                    var header = "";
                    var type;

                    for(var i = 0; i < arr.length; i++) {
                    header += arr[i].toString(16);
                    }

                    // Check the file signature against known types
                    switch (header) {
                    case "25504446":
                        type = "application/pdf";
                        break;
                    case "504b34":
                        type = "microsoft"
                        break;
                    default:
                        type = "unauthorized"; // Or you can use the blob.type as fallback
                        break;
                    }

                    if (type === "unauthorized") {
                        document.getElementById("file-error-text").innerText = "File is wrong type. PPT and PDF only";
                        document.getElementById("upload_file").classList.add("form-error");
                        document.getElementById("upload_file").value = ''; 
                    }
                };
                fileReader.readAsArrayBuffer(file);

            }
        }

async function onSubmit (e) {
            e.preventDefault();

            //ui show progress
            let submitButton = document.getElementById('submitButton');
            submitButton.disabled = true;
            
            //grab what we need from the form
            let uuid = crypto.randomUUID();
            let file = document.getElementById('upload_file').files[0]; //this.$refs.file.files[0];
            let filename = file ? "intake_" + uuid + (file.name.slice(file.name.lastIndexOf('.'))) : "";
            document.getElementById("url").value = document.getElementById("url").value.trim()
            let websiteURL = document.getElementById("url").value ? document.getElementById("url").value.trim() : "";
            //let productDemoVideo = document.getElementById("product_demo_video").value ? document.getElementById("product_demo_video").value : "";
            let scanCount = 0;
            let scanReturns = 0;

            //remove all error messages
            var allelements = document.querySelectorAll(".form-error")
            for (var i = 0, element; element = allelements[i++];) {
                element.classList.remove("form-error");
            }

            //kill if form is not done
            var elements = document.getElementById("submission_form").querySelectorAll("[required]")
            for (var i = 0, element; element = elements[i++];) {
                if (!element.value || (element.value && element.value === ' ')) {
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
            const isValidUrl = urlString=> {
                var urlPattern = new RegExp('^(https?:\\/\\/)?'+ // validate protocol
                    '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|'+ // validate domain name
                    '((\\d{1,3}\\.){3}\\d{1,3}))'+ // validate OR ip (v4) address
                    '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*'+ // validate port and path
                    '(\\?[;&a-z\\d%_.~+=-]*)?'+ // validate query string
                    '(\\#[-a-z\\d_]*)?$','i'); // validate fragment locator
                return !!urlPattern.test(urlString);
            }
                
            const isValidProtocol = urlString => {
                let url;
                try { 
                    url = new URL(urlString); 
                }
                catch(e){ 
                    return false; 
                }
                return url.protocol === "https:";
            }

            //trim the URL just in case there is a trailing whitespace and check for validity
            if (websiteURL !== "" && isValidUrl(websiteURL) === false) {
                document.getElementById("url").classList.add("form-error");
                document.getElementById("submitButton").disabled = false;
                document.getElementById("url").scrollIntoView({ behavior: "smooth", block: "center" });
                return false;
            }

            //fix any urls that are missing proper protocol
            if (websiteURL !== "" && isValidProtocol(websiteURL) === false) {
                document.getElementById("url").value = "https://"+document.getElementById("url").value;
                websiteURL = "https://"+document.getElementById("url").value;
            }

            //kill if product demo video is not a youtube link
            /*
            var pattern = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/;
            if (productDemoVideo !== "" && !productDemoVideo.match(pattern)) {
                // Invalid link
                document.getElementById("product_demo_video").classList.add("form-error");
                document.getElementById("submitButton").disabled = false;
                document.getElementById("product_demo_video").scrollIntoView({ behavior: "smooth", block: "center" });
                return false;
            }
            */

            //kill if doc is too big or wrong type
            if (file) {
                const fileSizeInBytes = file.size;
                const fileSizeInKB = fileSizeInBytes / 1024;
                const fileSizeInMB = fileSizeInKB / 1024;
                const fileType = file.type;
                const allowedTypes = ['application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/pdf'];

                //console.log('File Size (Bytes):', fileSizeInBytes);
                //console.log('File Size (KB):', fileSizeInKB);
                //console.log('File Size (MB):', fileSizeInMB);

                if (fileSizeInMB >= 6) {
                    document.getElementById("file-error-text").innerText = "File ("+ Math.round(fileSizeInMB * 10) / 10 +"MB) is larger than 5.0MB";
                    document.getElementById("upload_file").classList.add("form-error");
                    document.getElementById("upload_file").value = ''; 
                    document.getElementById("submitButton").disabled = false;
                    document.getElementById("upload_file").scrollIntoView({ behavior: "smooth", block: "center" });
                    return false;
                }

                if (!allowedTypes.includes(fileType)) {
                    document.getElementById("file-error-text").innerText = "File is wrong type. PPT and PDF only";
                    document.getElementById("upload_file").classList.add("form-error");
                    document.getElementById("upload_file").value = ''; 
                    document.getElementById("upload_file").scrollIntoView({ behavior: "smooth", block: "center" });
                    document.getElementById("submitButton").disabled = false;
                    return false;
                }

            }

            //set the form and submit
            let formData = new FormData(form.value);
            submitIntake();
            
            /*
            try {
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
                        document.getElementById("submitButton").disabled = false;
                        throw new Error('Sorry, Google thinks you are not human. Please reload the page and try again.');
                    }).then(function (res) {
                        console.log('CONTACT FORM OK TO SEND... SENDING');
                        if(res.data.body && res.data.body.success === true && res.data.body.score >= 0.7) {
                            
                            //if they are human submit the data
                            //submitIntake();
                        } else {
                            document.getElementById("submitButton").disabled = false;
                            throw new Error('Sorry, Google thinks you are not human. Please reload the page and try again.');
                        }
                    });
                });
            } catch (error) {
                document.getElementById("submitButton").disabled = false;
                throw new Error('Sorry, Google thinks you are not human. Please reload the page and try again.');
            }
            */

            async function submitIntake() {
                try {
                    let params = {
                        id: uuid,
                    }
                    if (file) {
                        params.docname = filename;
                        params.doctype = file.type;
                    }
                    for (const [key, value] of formData.entries()) {
                        Object.assign(params, { [key]: value });
                    }
                    const result = await $fetch('https://1qx1i4up00.execute-api.us-gov-west-1.amazonaws.com/default', {
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        query: params
                    });
                    const sleep = (delay) => new Promise((resolve) => setTimeout(resolve, delay))

                    if (result.status === 'Success') {
                        /*
                        let listsList = document.querySelectorAll('[data-lists]:checked');
                        if (listsList.length >= 1) {
                            addToNewsletter();
                            await sleep(2000);
                        }
                        */

                        if (websiteURL === "" && !file) {
                            window.location.href = "/"+document.getElementById("thankyoupage").value;
                        }
                        
                        //if there are URLs to scan, scan them
                        if (websiteURL !== "") scanCount++;
                        if (file) scanCount++;

                        //but slight pause so the system is not overloaded
                        if (websiteURL !== "") {
                            scanURL(websiteURL, 'company_website_scan_status');
                            await sleep(2000);
                        }
                        
                        //if there is a file, upload it
                        if (file) uploadFileToUrl(result.message);
                        
                    } else {
                        document.getElementById("submitButton").disabled = false;
                        throw new Error('Failed to submit your information. ID: '+uuid);
                    }
                } catch (error) {
                    document.getElementById("submitButton").disabled = false;
                    throw new Error('Failed to submit your information. ID: '+uuid);
                }
            }
            /*
            async function addToNewsletter() {
                //build the url to post
                // /email/lists/first name/last name/company name/tagged interests/alt email
                var buildURL = document.getElementById("email").value;
                let listsList = document.querySelectorAll('[data-lists]:checked');
                let lists = [];
                listsList.forEach(function(list) {
                    lists.push(list.value);
                });

                buildURL += '/'+lists;

                if (document.getElementById("first_name").value !== '') buildURL += '/'+document.getElementById("first_name").value;
                if (document.getElementById("last_name").value !== '') buildURL += '/'+document.getElementById("last_name").value;
                if (document.getElementById("company").value !== '') buildURL += '/'+document.getElementById("company").value;

                axios.get("/api/addsubscriber/" + buildURL);
            }
            */

            async function uploadFileToUrl(url) {
                try {
                    // Make the Axios POST request
                    const response = await $fetch.raw(url, {
                        method: 'PUT',
                        body: file,
                        headers: {
                            'Content-Type': file.type
                        }
                    });

                    //gtg
                    if (response.statusText === 'OK') {
                        scanURL("https://s3.us-gov-west-1.amazonaws.com/intakedocs.diu.mil/"+filename, 'pitchdeck_scan_status');
                    } else {
                        //dont do anything here, no biggy, we can just get the file later
                        scanReturns++;
                        if (scanCount === scanReturns) {
                            window.location.href = "/"+document.getElementById("thankyoupage").value;
                        }
                    }
                } catch (error) {
                    //dont do anything here, no biggy, we can just get the file later
                    scanReturns++;
                    if (scanCount === scanReturns) {
                        window.location.href = "/"+document.getElementById("thankyoupage").value;
                    }
                    //console.error("Error uploading file:", error.message);
                    //document.getElementById("submitButton").disabled = false;
                    //alert('Upload Failed, please try again');
                    //return false;
                }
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
                        scanReturns++;
                        if (scanCount === scanReturns) {
                            window.location.href = "/"+document.getElementById("thankyoupage").value;
                        }
                    } else {
                        //dont do anything here, no biggy, we can just get the file later
                        scanReturns++;
                        if (scanCount === scanReturns) {
                            window.location.href = "/"+document.getElementById("thankyoupage").value;
                        }
                    }
                } catch (error) {
                    //dont do anything here, no biggy, we can just get the file later
                    scanReturns++;
                    if (scanCount === scanReturns) {
                        window.location.href = "/"+document.getElementById("thankyoupage").value;
                    }
                    //console.log('error scanning', error)
                    //document.getElementById("submitButton").disabled = false;
                    //alert('Please try again - We can not safely verify '+url);
                    //return false;
                }
            }
        }
</script>

<style>

.trl-title {
    font-size: 12px;
    background-color: #484848;
    color: var(--white);
    padding: 10px;
    margin-left: -16px;
    margin-top: 16px;
    display: inline-block;
    border-radius: 5px;
    cursor: pointer;
    user-select: none;
}

#trl-info {
    display: none;
    background-color: #484848;
    color: var(--white);
    padding: 10px;
    margin-top: -33px;
    border-radius: 3px;
    margin-left: -16px;
    cursor: pointer;
    user-select: none;
}

#trl-info p { font-size: 13px; }

</style>