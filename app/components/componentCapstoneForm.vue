<template>
    <section class="component signup-form lightblue">
        <div class="row" v-if="fields.leadText">
            <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
        </div>
        
        <div id="signup">
            <div class="row">
                <form ref="form" class="signup_form" id="submission_form" @submit="onSubmit" enctype="multipart/form-data" novalidate>

                    <input type="hidden" id="recordType" name="recordType" :value="fields.variables.recordType" />

                    <h6>Tell us about the University</h6>
                    <div class="half">
                        <label for="university_name">University Name<span>*</span></label>
                        <input id="university_name" name="university_name" type="text" placeholder="University Name" required />
                        <span class="error-text">Please enter the name of your University</span>
                    </div>
                    <div class="half">
                        <label for="university_dept">University Department<span>*</span></label>
                        <input id="university_dept" name="university_dept" type="text" placeholder="University Department Name" required />
                        <span class="error-text">Please enter the name of your University Department</span>
                    </div>
                    <div class="forth">
                        <label for="street">University Address<span>*</span></label>
                        <input type="text" id="street" name="street" placeholder="Street Address" required />
                        <span class="error-text">Please enter an address</span>
                    </div>
                    <div class="forth">
                        <label for="city">City<span>*</span></label>
                        <input type="text" name="city" id="city" placeholder="City" required/>
                        <span class="error-text">Please enter a city</span>
                    </div>
                    <div class="forth">
                        <label for="state">State<span>*</span></label>
                        
                        <region-select v-model="region" country="US" :region="region" name="state" id="state" placeholder="State" required />
                        
                        <span class="error-text">Please select a state</span>
                    </div>
                    <div class="forth">
                        <label for="zip">Postal Code<span>*</span></label>
                        <input type="text" name="zip" id="zip" placeholder="Postal / Zip Code" maxlength="10" required />
                        <span class="error-text">Please enter a postal code</span>
                    </div>

                    <div class="break"></div>
                    
                    <div class="full">
                        <label style="margin-right: 16px;">Which system does your university follow?</label>
                        <label for="course_system_semester">Semester</label>
                        <input type="radio" name="course_system" id="semester" checked />
                        <label for="course_system_quarter">Quarter</label>
                        <input type="radio" name="course_system" id="quarter" />
                    </div>

                    <div class="break"></div>

                    <div class="half">
                        <label for="university_poc">University Point of Contact<span>*</span></label>
                        <input id="university_poc" name="university_poc" type="text" placeholder="First and Last Name" required />
                        <span class="error-text">Please enter the name of the University Point of Contact</span>
                    </div>

                    <div class="half">
                        <label for="university_poc_email">Email Address<span>*</span></label>
                        <input id="university_poc_email" name="university_poc_email" type="email" placeholder="email@address.com" required />
                        <span class="error-text">Please enter the email of the University Point of Contact</span>
                    </div>
                    
                    <div class="half">
                        <label for="university_poc_phone">Phone Number<span>*</span></label>
                        <input id="university_poc_phone" name="university_poc_phone" type="tel" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" placeholder="xxx-xxx-xxxx" required />
                        <span class="error-text">Please enter the phone number of the University Point of Contact</span>
                    </div>

                     <div class="half">
                        <label for="university_poc_title">Title<span>*</span></label>
                        <input id="university_poc_title" name="university_poc_title" type="text" placeholder="Position / Title" required />
                        <span class="error-text">Please enter the title of the University Point of Contact</span>
                    </div>

                    <div class="break"></div>

                     <div class="full">
                        <label style="margin-right: 16px;">Will you be the main point of contact for project placement?<span>*</span></label>
                        <span style="white-space: nowrap;">
                        <label for="poc_main_contact_yes">Yes</label>
                        <input type="radio" name="university_poc_main_contact" id="university_poc_main_contact_yes" value="yes" v-model="are_you_poc" checked />
                        <label for="_poc_main_contact_no">No</label>
                        <input type="radio" name="university_poc_main_contact" id="poc_main_contact_no" value="no" v-model="are_you_poc" />
                        </span>
                    </div>

                    <template v-if="are_you_poc === 'no'">
                        <h6>If no, please provide the name and email of the contact person</h6>
                        <div class="half">
                            <label for="additional_poc">Additional Point of Contact Name<span>*</span></label>
                            <input id="additional_poc" name="additional_poc" type="text" placeholder="First and Last Name" required />
                            <span class="error-text">Please enter the name of the Additional Point of Contact Name</span>
                        </div>

                        <div class="half">
                            <label for="additional_poc_email">Email Address<span>*</span></label>
                            <input id="additional_poc_email" name="additional_poc_email" type="email" placeholder="email@address.com" required />
                            <span class="error-text">Please enter the email of the Additional Point of Contact Name</span>
                        </div>
                    </template>

                    <div class="break"></div>

                    <div class="full">
                        <label style="margin-right: 16px;">Will you be the main point of contact for agreements/procurement?<span>*</span></label>
                        <span style="white-space: nowrap;">
                        <label for="procurement_poc_main_contact_yes">Yes</label>
                        <input type="radio" name="procurement_poc_main_contact" id="procurement_poc_main_contact_yes" value="yes" v-model="are_you_procurer" checked />
                        <label for="procurement_poc_main_contact_no">No</label>
                        <input type="radio" name="procurement_poc_main_contact" id="procurement_poc_main_contact_no" value="no" v-model="are_you_procurer" />
                        </span>
                    </div>

                    <template v-if="are_you_procurer === 'no'">
                        <h6>If no, please provide the neame and email for agreements/procurements</h6>
                        <div class="half">
                            <label for="procurement_poc">Procurement Point of Contact Name<span>*</span></label>
                            <input id="procurement_poc" name="procurement_poc" type="text" placeholder="First and Last Name" required />
                            <span class="error-text">Please enter the name of the Procurement Point of Contact Name</span>
                        </div>

                        <div class="half">
                            <label for="procurement_poc_email">Email Address<span>*</span></label>
                            <input id="procurement_poc_email" name="procurement_poc_email" type="email" placeholder="email@address.com" required />
                            <span class="error-text">Please enter the email of the Procurement Point of Contact Name</span>
                        </div>
                    </template>

                    <div class="break"></div>

                    <h6>Tell us about your Capstone/Senior Design Course</h6>
                    <div class="forth">
                        <label for="course_title">Course Title<span>*</span></label>
                        <input id="course_title" name="course_title" type="text" placeholder="Title of Course" required />
                        <span class="error-text">Please enter the title of the course</span>
                    </div>

                    <div class="forth">
                        <label for="course_number">Course Number<span>*</span></label>
                        <input id="course_number" name="course_number" type="text" placeholder="Number of Course" required />
                        <span class="error-text">Please enter the number of the course</span>
                    </div>

                    <div class="half">
                        <label for="course_desc">Course Description<span>*</span></label>
                        <input id="course_desc" name="course_desc" type="text" placeholder="200 Chararacters or less" required />
                        <span class="error-text">Please enter a course description</span>
                    </div>

                    <div class="forth">
                        <label for="course_start_date">Course Start Date</label>
                        <input type="date" id="course_start_date" name="course_start_date">
                    </div>

                     <div class="forth">
                        <label for="course_end_date">Course End Date</label>
                        <input type="date" id="course_end_date" name="course_end_date">
                    </div>

                    <div class="half">
                        <label for="course_needed_date">Date you need Problem sets by</label>
                        <input type="date" id="course_needed_date" name="course_needed_date">
                    </div>

                    <div class="break"></div>

                    <div class="half">
                        <label for="capstone_request_type">What will your Capstone funding request type be?<span>*</span></label>
                        <select id="capstone_request_type" name="capstone_request_type" required>
                            <option value="" disabled>Choose a funding request type</option>
                            <option value="Capstone Agreement">Capstone Agreement</option>
                            <option value="University material purchase">University material purchase (reimburse)</option>
                            <option value="TTI material purchase">TTI material purchase</option>
                            <option value="N/A"> N/A (no funding required/requested)</option>
                            <option value="Unsure">Unsure (request follow-up)</option>
                        </select>
                        <span class="error-text">Please select a funding request type</span>
                    </div>

                    <div class="half">
                        <label for="course_number_requested">Number of Capstone projects/problem sets requested<span>*</span></label>
                        <input id="course_number_requested" name="course_number_requested" type="number" min="1" step="1" value="1" placeholder="Number of projects/problems" required />
                        <span class="error-text">Please enter the number of projects/problems requested</span>
                    </div>

                    <div class="half">
                        <label style="margin-right: 16px;">Have you submitted a project/problem set to DIU (formerly NSIN) Capstone before?</label>
                        <span style="white-space: nowrap;">
                        <label for="course_submitted_before_yes">Yes</label>
                        <input type="radio" name="course_course_submitted_before" id="course_submitted_before_yes" value="yes" checked />
                        <label for="course_system_course_submitted_before">No</label>
                        <input type="radio" name="course_course_submitted_before" id="course_submitted_before_no" value="no" />
                        </span>
                    </div>

                    <div class="half">
                        <label for="capstone_request_semester">Which iteration applies to your course?<span>*</span></label>
                        <select id="capstone_request_semester" name="capstone_request_semester" required>
                            <option value="" selected disabled>Choose an iteration</option>
                            <option value="Fall only">Fall only</option>
                            <option value="Fall-Spring">Fall-Spring</option>
                            <option value="Spring only">Spring only</option>
                            <option value="Spring-Summer">Spring-Summer</option>
                            <option value="Spring-Fall">Spring-Fall</option>
                            <option value="Summer only">Summer only</option>
                            <option value="Summer-Fall">Summer-Fall</option>
                        </select>
                        <span class="error-text">Please select an iteration</span>
                    </div>
                    

                    <div class="full">
                        <div style="visibility:hidden; position:absolute; left: -5000px; padding:1rem; margin-right: 20px; background-color:white; display: inline-block;">
                            <label for="SF_OID__c">You're Human Right?</label>
                            <input type="checkbox" name="SF_OID__c" id="SF_OID__c" />
                        </div>
                        <button id="submitButton" type="submit" class="button connect" style="pointer-events: none;"></button>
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

const selectedTech = ref('')
const diuhub = ref('0')
const country = ref('')
const region = ref('')
const hq_country = ref('')
const hq_region = ref('')
const parent_country = ref('')
const parent_region = ref('')
const are_you_poc = ref('yes')
const are_you_procurer = ref('yes')
const form = ref(null)

function toggleTrl() {
            if (document.getElementById('trl-info').style.display === 'none' || document.getElementById('trl-info').style.display === '') {
                document.getElementById('trl-info').style.display = 'block';
            } else {
                document.getElementById('trl-info').style.display = 'none';
            }
        }

function checkFile (event) {
            let file = event.target.files[0];
            document.getElementById("upload_file").classList.remove("form-error");

            //kill if doc is too big or wrong type
            if (file) {
                const fileSizeInBytes = file.size;
                const fileSizeInKB = fileSizeInBytes / 1024;
                const fileSizeInMB = fileSizeInKB / 1024;
                const fileType = file.type;
                const allowedTypes = ['application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/pdf'];

                //console.log('File Size (Bytes):', fileSizeInBytes);
                //console.log('File Size (KB):', fileSizeInKB);
                //console.log('File Size (MB):', fileSizeInMB);

                if (fileSizeInMB >= 5) {
                    document.getElementById("file-error-text").innerText = "File ("+ Math.round(fileSizeInMB * 10) / 10 +"MB) is larger than 5.0MB";
                    document.getElementById("upload_file").classList.add("form-error");
                    document.getElementById("upload_file").value = ''; 
                }

                if (!allowedTypes.includes(fileType)) {
                    document.getElementById("file-error-text").innerText = "File is wrong type. PPT, WORD and PDF only";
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
                        document.getElementById("file-error-text").innerText = "File is wrong type. PPT, WORD and PDF only";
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
            let productDemoVideo = document.getElementById("product_demo_video").value ? document.getElementById("product_demo_video").value : "";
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
            var pattern = /^(?:https?:\/\/)?(?:m\.|www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/;
            if (productDemoVideo !== "" && !productDemoVideo.match(pattern)) {
                // Invalid link
                document.getElementById("product_demo_video").classList.add("form-error");
                document.getElementById("submitButton").disabled = false;
                document.getElementById("product_demo_video").scrollIntoView({ behavior: "smooth", block: "center" });
                return false;
            }

            //kill if doc is too big or wrong type
            if (file) {
                const fileSizeInBytes = file.size;
                const fileSizeInKB = fileSizeInBytes / 1024;
                const fileSizeInMB = fileSizeInKB / 1024;
                const fileType = file.type;
                const allowedTypes = ['application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/vnd.ms-powerpoint', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/pdf'];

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
                    document.getElementById("file-error-text").innerText = "File is wrong type. PPT, WORD and PDF only";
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
                        let listsList = document.querySelectorAll('[data-lists]:checked');
                        if (listsList.length >= 1) {
                            addToNewsletter();
                            await sleep(2000);
                        }

                        if (websiteURL === "" && productDemoVideo === "" && !file) {
                            window.location.href = '/thank-you-for-your-interest';
                        }
                        
                        //if there are URLs to scan, scan them
                        if (websiteURL !== "") scanCount++;
                        if (productDemoVideo !== "") scanCount++;
                        if (file) scanCount++;

                        //but slight pause so the system is not overloaded
                        if (websiteURL !== "") {
                            scanURL(websiteURL, 'company_website_scan_status');
                            await sleep(2000);
                        }
                        
                        if (productDemoVideo !== "") {
                            scanURL(productDemoVideo, 'product_demo_video_scan_status');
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

                $fetch('/api/addsubscriber/' + buildURL);
            }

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
                            window.location.href = '/thank-you-for-your-interest';
                        }
                    }
                } catch (error) {
                    //dont do anything here, no biggy, we can just get the file later
                    scanReturns++;
                    if (scanCount === scanReturns) {
                        window.location.href = '/thank-you-for-your-interest';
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
                            window.location.href = '/thank-you-for-your-interest';
                        }
                    } else {
                        //dont do anything here, no biggy, we can just get the file later
                        scanReturns++;
                        if (scanCount === scanReturns) {
                            window.location.href = '/thank-you-for-your-interest';
                        }
                    }
                } catch (error) {
                    //dont do anything here, no biggy, we can just get the file later
                    scanReturns++;
                    if (scanCount === scanReturns) {
                        window.location.href = '/thank-you-for-your-interest';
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

::-webkit-datetime-edit {
    color:#808080;
}

</style>