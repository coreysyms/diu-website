<template>
  <main class="careers">
    <header class="blue" :data-openaois="aois.length">
        <div class="grid-container">
            <h1>We've put together a special combination of military and civilian expertise.</h1>
            <div class="text-container">
                <p>At DIU, we accelerate commercial technology into the DoD to meet today and tomorrow's national security challenges.</p>
                <p>Join us on our mission as we build a more secure world.</p>
            </div>
            <div class="text-container end">
                <select class="button combo" @change="selectChange">
                    <option disabled selected>Reach Out Today</option>
                    <option value="https://diu.applytojob.com/apply/RSuyhBWoiW/Active-Duty-Military-Interested-In-Tour-Assignment-At-DIU">I am Active Military</option>
                    <option value="https://diu.applytojob.com/apply">I am a Reservist</option>
                    <option value="https://diu.applytojob.com/apply">I am a Civilian</option>
                </select>
            </div>
        </div>
    </header>

    <div class="image-bar"></div>
    <div id="maincontent"></div>
    <section class="mission-statement">
        <div class="grid-container">
            <p><small>DIU is changing how the Department of Defense approaches commercial technology adoption.</small></p>
            <p class="h3">We're a DoD organization headquartered in Silicon Valley comprised of active military, reservists, and civilians across a variety of technology fields.</p>
            <p class="h3">We partner with the Services, Components and Agencies to quickly prototype and scale new technology to help protect our country.</p>
        </div>
    </section>

    <section class="testimonial">
        <div class="grid-container">
            <div class="text">
                <blockquote>
                    <p>It's rare to find a place where the leadership equips you with the resources you need and then sets you loose with such high levels of autonomy, to get results. The trust between leaders and PMs is astonishing, and enabled me to move quickly, think creatively and act decisively (confident I'd have the support of the organization) to solve problems. Maturity is a requirement here.</p>
                    <cite>- Alex O. on what makes DIU unique within the DoD</cite>
                </blockquote>
                <h2>Here you will</h2>
                <p class="up-4"><span>Work at the intersection of national security, private investment and commercial tech.</span></p>
                <p class="up-4"><span>Collaborate with top talent and help drive real change.</span></p>
                <p class="up-4"><span>Be exposed to emerging technology.</span></p>
                <p class="up-4"><span>Get valuable experience to advance your career.</span></p>
            </div>
            <div class="video">

            </div>

            <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/7ukhlEthOQiszZifKjXDux/618a03cf7bbaa1805dc782c01641313c/Oliver_Alex_C5_Headshot.jpeg" alt="Alex O Headshot" />

            <div class="here-you-will-mobile">
                <h2>Here you will</h2>
                <p class="up-4"><span>Work at the intersection of national security, private investment and commercial tech.</span></p>
                <p class="up-4"><span>Collaborate with top talent and help drive real change.</span></p>
                <p class="up-4"><span>Be exposed to emerging technology.</span></p>
                <p class="up-4"><span>Get valuable experience to advance your career.</span></p>
            </div>
        </div>
    </section>

    <section class="what-we-do">
        <div class="grid-container">
            <div class="text">
                <h3>Be a part of the change that will bring solutions for tomorrow's needs in today's fields.</h3>
                <p>Bring your current skills to match our mission in today's top industries.</p>
                <ul id="controls" data-v-1cab50ca=""><li data-v-1cab50ca=""><a data-v-1cab50ca="" href="#Artificial-Intelligence" class="carousel-links">Artificial Intelligence</a></li><li data-v-1cab50ca=""><a data-v-1cab50ca="" href="#Autonomy" class="carousel-links">Autonomy</a></li><li data-v-1cab50ca=""><a data-v-1cab50ca="" href="#Cyber-and-Telecom" class="carousel-links">Cyber and Telecom</a></li><li data-v-1cab50ca=""><a data-v-1cab50ca="" href="#Emerging-Technology" class="carousel-links">Emerging Technology</a></li><li data-v-1cab50ca=""><a data-v-1cab50ca="" href="#Energy" class="carousel-links">Energy</a></li><li data-v-1cab50ca=""><a data-v-1cab50ca="" href="#Human-Systems" class="carousel-links">Human Systems</a></li><li data-v-1cab50ca=""><a data-v-1cab50ca="" href="#Space" class="carousel-links">Space</a></li></ul>
            </div>
            <div class="carousel" data-v-1cab50ca=""><div data-v-1cab50ca="" id="Artificial-Intelligence" class="carousel-item"><div data-v-1cab50ca="" class="text"><h6 data-v-1cab50ca="">01</h6> <h4 data-v-1cab50ca="">Artificial Intelligence</h4> <p data-v-1cab50ca="">Applying artificial intelligence and machine learning to accelerate critical decision making and operational impact
</p></div> <div data-v-1cab50ca="" class="image" style="background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/1JUNYXUQCtcZHbgWsaZucN/c40ffbfa7750fad0f6c1c751d9184259/Artificial_Intelligence.jpg');"></div></div><div data-v-1cab50ca="" id="Autonomy" class="carousel-item"><div data-v-1cab50ca="" class="text"><h6 data-v-1cab50ca="">02</h6> <h4 data-v-1cab50ca="">Autonomy</h4> <p data-v-1cab50ca="">Accelerating the adoption and scaling of trusted commercial autonomy and improving our ability to counter adversarial systems</p></div> <div data-v-1cab50ca="" class="image" style="background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/3W9nlNhhXHnlMiCytsMh0b/3307c222aa0dd05f00f340301d37c3ed/Autonomy_focus_area.jpg');"></div></div><div data-v-1cab50ca="" id="Cyber-and-Telecom" class="carousel-item"><div data-v-1cab50ca="" class="text"><h6 data-v-1cab50ca="">03</h6> <h4 data-v-1cab50ca="">Cyber and Telecom</h4> <p data-v-1cab50ca="">Securing and protecting the DoD's computer networks, warfighting systems, critical infrastructure and information from attacks to enable communications and enhance situational awareness
</p></div> <div data-v-1cab50ca="" class="image" style="background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/1piDhWfIPWEombvtyNST8J/8ba077955a8ca60d4639276fdfbb0f50/Cyber.jpg');"></div></div><div data-v-1cab50ca="" id="Emerging-Technology" class="carousel-item"><div data-v-1cab50ca="" class="text"><h6 data-v-1cab50ca="">04</h6> <h4 data-v-1cab50ca="">Emerging Technology</h4> <p data-v-1cab50ca="">Advancing initiatives derived from  multi-disciplinary, deep-tech offerings from the commercial and non-traditional ecosystems that do not have a clear, well established pathway within the Department of Defense. </p></div> <div data-v-1cab50ca="" class="image" style="background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/2YGshDhxKiLFEPElaXHQvN/c3cf354ca11e8d731a1e885c53aceab3/EmergingTechnologies_focus-area.png');"></div></div><div data-v-1cab50ca="" id="Energy" class="carousel-item"><div data-v-1cab50ca="" class="text"><h6 data-v-1cab50ca="">05</h6> <h4 data-v-1cab50ca="">Energy</h4> <p data-v-1cab50ca="">Leveraging advancements in the commercial sector to strengthen resilience on military installations and enhance operational energy capabilities.</p></div> <div data-v-1cab50ca="" class="image" style="background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/2FyGNZxzVitCOw5QklOUi3/aa5c06fbca177c21b80fc6ffabbfa1f7/Energy_3__1_.jpg');"></div></div><div data-v-1cab50ca="" id="Human-Systems" class="carousel-item"><div data-v-1cab50ca="" class="text"><h6 data-v-1cab50ca="">06</h6> <h4 data-v-1cab50ca="">Human Systems</h4> <p data-v-1cab50ca="">Optimizing the human system and its enabling platforms through enhanced equipment, innovative training, and novel health applications</p></div> <div data-v-1cab50ca="" class="image" style="background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/sy79cUHWRUPG12Mtckjvr/621ddd89020abdda98f395d6c2c0377a/Human_Systems.jpg');"></div></div><div data-v-1cab50ca="" id="Space" class="carousel-item"><div data-v-1cab50ca="" class="text"><h6 data-v-1cab50ca="">07</h6> <h4 data-v-1cab50ca="">Space</h4> <p data-v-1cab50ca="">Developing on-demand access to space, persistent satellite capabilities, and broadband space data transfer</p></div> <div data-v-1cab50ca="" class="image" style="background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/7tSO3LipVfSrvFAw4LK7gI/1dc512240575dc87444a9c779d305dad/Space.jpg');"></div></div></div>
        </div>
    </section>

    <section class="path-ways">
        <div class="grid-container">
            <h2>Match your skills and experience to our mission</h2>
            <p>Military and civilian career opportunities across in-demand technology fields, talk with us today.</p>
            <div class="path active-mil">
                <a href="https://diu.applytojob.com/apply/RSuyhBWoiW/Active-Duty-Military-Interested-In-Tour-Assignment-At-DIU" target="_blank">
                    <div class="img-wrapper">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/3d0etoWOUPs808DA7GtSjX/49cd653095d609fea9199059a685493c/active-mil.png" />
                        <div class="text-overlay">
                            <h6>I am Active</h6>
                            <h3>Military</h3>
                        </div>
                    </div>
                    <div class="text">
                        <p>Serve, learn and take your joint skills back to your Service.</p>
                        <p>Reach Out Today &#8594;</p>
                    </div>
                </a>
            </div>

            <div class="path reservist">
                <a href="https://diu.applytojob.com/apply" target="_blank">
                    <div class="img-wrapper">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/6V1RjWN9wLQiFwNf7qJwgA/7450d115a18eac117844917441959ff5/reservist.png" />
                        <div class="text-overlay">
                            <h6>I am a</h6>
                            <h3>Reservist</h3>
                        </div>
                    </div>
                    <div class="text">
                        <p>Bring your civilian skills and expertise here.</p>
                        <p>Reach Out Today &#8594;</p>
                    </div>
                </a>
            </div>

            <div class="path civilian">
                <a href="https://diu.applytojob.com/apply" target="_blank">
                    <div class="img-wrapper">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/5iGRBWlERJijdR3xD8WAEu/87546b1582d69993429e337a3c9c5a6a/civilian.png" />
                        <div class="text-overlay">
                            <h6>I am a</h6>
                            <h3>Civilian</h3>
                        </div>
                    </div>
                    <div class="text">
                        <p>Come make a difference with the top talent in the DoD.</p>
                        <p>Reach Out Today &#8594;</p>
                    </div>
                </a>
            </div>
        </div>
    </section>

    <section class="faq">
        <div class="grid-container">
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know about working for DIU. Still can't find the answer you are looking for? <nuxt-link to="/contact-DIU">Reach out to our support team.</nuxt-link></p>
            <dd>
                <dl>
                    <h6>I'm active duty military and I am interested in serving at DIU for my next duty station so I filled out the active duty questionnaire and submitted my resume. How and when will I know if I'll be selected for a billet?</h6>
                    <p>DIU currently has a small number of active component billets from the Air Force, Army, Navy and Space Force. In order for individuals to be selected to backfill a vacant military billet, there must be proper timing, solid background/skillset fit for our unique mission here at DIU and for the role the billet is aligned to, and finally alignment with your service career management office.  Please navigate to our Active Military interest page for more information.  Indicating your interest here does not preclude you from your responsibility to engage with your career management office for your next duty assignment.</p>
                </dl>

                <dl>
                    <h6>I am a Reservist/Guard member and am interested in an opportunity to serve on temporary full-time orders (ADOS, MPA, etc) at DIU, how do I find these opportunities?</h6>
                    <p>Thank you for your interest!  We have a Joint Reserve Detachment (JRD) sourced with IMA billets from the Air Force, Army, Navy, and Marine Corps.  At times we have opportunities to activate JRD members to temporary full time duty, or bring on additional supplemental military for temporary orders.  Please navigate to the <a href="https://diu.applytojob.com/" target="_blank">Opportunities page</a> and fill out the appropriate questionnaire for your service.  As these temporary full-time opportunities arise for ADOS orders, DIU will post those at this site and  engage with those indicating interest in this type of opportunity.</p>
                </dl>

                <dl>
                    <h6>Does DIU hire through USA jobs for federal civilian positions?</h6>
                    <p>Yes, we have government civilian billets (mostly NH-04 and Highly Qualified Experts) that come vacant and we backfill through the standard federal hiring process.  Please see <a href="https://www.opm.gov/frequently-asked-questions/employment-faq/federal-hiring/" target="_blank">OPM site</a> for general guidance on federal hiring practices.</p>
                </dl>

                <dl>
                    <h6>What is the Intergovernmental Personnel Act (IPA) and does DIU have the ability to use it to attract talent?</h6>
                    <p>The <a href="https://www.opm.gov/policy-data-oversight/hiring-information/intergovernment-personnel-act/" target="_blank">IPA program</a> provides the assignment of personnel between Federal Government, state governments, local governments, institutions of higher education, Indian tribal government, federally funded research and development centers, nonprofit organizations, and other eligible organizations.  DIU uses the IPA program to provide technical support to a number of our portfolios.</p>
                </dl>

                <dl>
                    <h6>What is a Special Governmental Employee (SGE) and how do you employ SGE's at DIU?</h6>
                    <p>You can read about <a href="https://www.oge.gov/Web/278eGuide.nsf/Content/Definitions~Special+Government+Employee+(SGE)" target="_blank">Special Governmental Employees here</a>.  DIU has a number of SGEs that assist with building relationships and partnerships with the commercial sector as well as regional engagement.</p>
                </dl>
            </dd>
        </div>
    </section>

    <section class="only-the-best">
        <div class="grid-container">
            <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/2W3qlv0UqjzfnZv1ewu81G/9fd411796511551ed739ddea966ef947/best_diu_ani__1_.gif" />
            <div class="text">
                <p>If you are interested in working with emerging technology and companies while contributing to the defense of our country, DIU is interested in you.</p>
                <p>
                    <select class="button combo" @change="selectChange">
                        <option disabled selected>Reach Out Today</option>
                        <option value="https://diu.applytojob.com/apply/RSuyhBWoiW/Active-Duty-Military-Interested-In-Tour-Assignment-At-DIU">I am Active Military</option>
                        <option value="https://diu.applytojob.com/">I am a Reservist</option>
                        <option value="https://diu.applytojob.com/apply/DzBNV1wpLo/Civilian-Full-Time-Role-Interest-At-DIU">I am a Civilian</option>
                    </select>
                </p>
            </div>
        </div>
    </section>

  </main>
</template>

<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)
const pageMeta = computed(() => site.pageMeta.value)
const aois = computed(() => site.aois.value || [])

useSeoMeta({
  title: () => pageData.value?.fields?.metaTitle || `${pageMeta.value.title} - ${pageData.value?.title || ''}`,
  description: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  ogTitle: () => pageData.value?.fields?.metaTitle || pageMeta.value.title,
  ogDescription: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  ogImage: () => pageMeta.value.shareImage,
  twitterDescription: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  twitterImage: () => pageMeta.value.shareImage
})

useHead({
  link: [
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Montserrat:400,500,700' }
  ]
})

function selectChange (event) {
  const selectElement = event.target
  const value = selectElement.value
  window.location.href = value
}

onMounted(() => {
  const navbar = document.getElementsByTagName('nav')[0]
  if (!navbar.classList.contains('blue')) navbar.classList.add('blue')

  document.querySelector('#controls').addEventListener('click', (event) => {
    const $slide = document.querySelector(event.target.getAttribute('href'))
    const $links = document.querySelectorAll('.carousel-links')

    if (!$slide) return

    $links.forEach((link) => {
      link.parentElement.classList.remove('active')
    })
    event.target.parentElement.classList.add('active')

    event.preventDefault()
    $slide.scrollIntoViewIfNeeded()
  })
})
</script>

<style scoped>
    h1, h2, h3, h4 {
        font-family: Montserrat;
        font-weight: 500;
        color: #2D2D2D;
    }

     .h1, .h2, .h3, .h4 {
        font-family: Montserrat;
        font-weight: 300;
    }

    h1 { 
        font-size: 60px;
        line-height: 78px;
    }

    h2,
    .h2 {
        font-size: 48px;
        line-height: 64px;
    }

    h3,
    .h3 {
        font-size: 32px;
        line-height: 43px;
    }

    p {
        font-size: 17px;
        line-height: 29px;
    }

    @media screen and (max-width:760px) {
         h1 { 
            font-size: 48px;
            line-height: 64px;
        }

        h2,
        .h2 {
            font-size: 32px;
            line-height: 43px;
        }

        h3,
        .h3 {
            font-size: 24px;
            line-height: 32px;
        }
    }



    header {
        margin-bottom:0;
        padding-bottom: 0;
    }
    
    header .grid-container {
        display: grid;
        grid-template-columns: repeat(21,1fr);
        max-width: 80rem;
        margin: 1rem auto 0 auto;
    }

    header h1 {
        grid-column: 1 / 13;
        color:white;
    }
    header .text-container {
        grid-column: 14 / -1;
        margin: auto auto 1.5rem 0;
    }

    header .text-container p {
        font-size: 24px;
        line-height: 33px;
        letter-spacing: 0.05px;
    }

    header .text-container p:last-child {
        margin-bottom:0;
    }

    header .text-container.end {
        margin-bottom: 2px;
        margin-top: 1rem;
    }

    .image-bar {
        width: 150%;
        background-position: center center;
        background-repeat: no-repeat;
        background-image: url(https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/1nrX5Np9VuY6OhKjNttvHS/743691bc05a84bb20f754e74565a482a/talent-careers-bg.png), linear-gradient(180deg, var(--blue) 50%, #f5f5f5 50%);
        height: 564px;
    }


     @media screen and (max-width:1300px) {
        header .grid-container {
            margin:1rem 2rem 0 2rem;
        }
    }

    @media screen and (max-width:980px) {
        header {
            padding-top: 80px;
            padding-bottom: 80px;
        }

        header h1 {
            grid-column: 1 / -1;
            margin-bottom: 40px;
        }

        header .text-container {
            grid-column: 3 / 14;
        }

        header .text-container.end {
            grid-column: 16 / -1;
            grid-row: 2;
        }
    }

     @media screen and (max-width:760px) {
         header .text-container {
            grid-column: 1 / 14;
        }
     }

      @media screen and (max-width:640px) {
        header h1 {
            grid-column: 2 / -2;
        }

        header .text-container {
            grid-column: 2 / -2;
        }

        header .text-container.end {
            grid-column: 2 / -2;
            grid-row: 3;
        }
     }



     @media screen and (max-width:45rem) {

        header .grid-container {
            margin:1rem 1rem 0 1rem;
        }
    }






     .grid-container {
        display: grid;
        grid-template-columns: repeat(21,1fr);
        max-width: 80rem;
        margin: 1rem auto 0 auto;
    }

    @media screen and (max-width:79rem) {
        .grid-container {
            margin:1rem 2rem 0 2rem;
        }
    }

     @media screen and (max-width:45rem) {
        .grid-container {
            margin:1rem 1rem 0 1rem;
        }
    }

    .mission-statement {
        padding-top: 6rem;
        margin-top: 0;
        background-color: #f5f5f5;
        margin-bottom: 0;
    }

    .mission-statement p { 
        grid-column: 2 / 5;
    }
    .mission-statement .h3 { 
        grid-column: 6 / -2;
        margin-top: 0.25rem;
    }

    @media screen and (max-width:980px) {
        .mission-statement p { 
            grid-column: 2 / 8;
        }
        .mission-statement .h3 { 
            grid-column: 2 / -2;
            margin-top: 0.25rem;
        }
    }

    @media screen and (max-width:760px) {
         .mission-statement p { 
            grid-column: 2 / 15;
        }
    }




    .testimonial {
        padding-top: 3rem;
        margin-top: 0;
        background-image: linear-gradient(180deg, #f5f5f5 calc(3rem + 300px), #ffffff calc(3rem + 300px));
    }

    .testimonial .text {
        grid-column: 2 / 12;
        display: grid;
        grid: inherit;
        grid-template-columns: repeat(10,1fr);

        grid-column: 1 / 16;
    }

    .testimonial img {
        grid-column: 17 / -1;
    }

    @media screen and (max-width:700px) {
     .testimonial img {
        display: none;
     }   
    }

    .testimonial p.up-4 {
        font-family: Montserrat;
        font-size: 16px;
    }

    .testimonial p.up-4 span {
        display: inline-block;
        border-left: solid 2px #808080;
        padding-left: 24px;
    }

    .testimonial p.up-4:nth-child(odd) {
        grid-column: 1 / 6;
    }

    .testimonial p.up-4:nth-child(even) {
        grid-column: 7 / -1;
    }

    .testimonial blockquote {
        grid-column: 3 / -1;
        text-align: right;
        padding: 0;
        margin: 80px 0 auto auto;
        position: relative;

        margin:0 0 80px auto;
    }
    .testimonial blockquote p {
        font-size: 20px;
        line-height: 32px;
        font-style: italic;
    }
    .testimonial blockquote::before {
        content:open-quote;
        color:#233B6E;
        font-family: Montserrat;
        font-size: 48px;
        font-weight: 700;
        position: absolute;
        left: 0;
        transform: translateX(-100%);
        top: 0;
    }
    .testimonial blockquote cite {
        font-size: 12px;
        font-style:normal;
        font-family: Montserrat;
    }
    .testimonial .text h2 {
        grid-column: 1 / -1;
    }
    .testimonial .video {
        grid-column: 13 / -1;
        height: 500px;
        width: 400px;
        background-color: sandybrown;
        box-shadow: 0px 0px 24px rgb(45 45 45 / 25%);
        border-radius: 5px;

        display: none;
    }

    .here-you-will-mobile {
        display: none;
        margin-top:24px;
        grid-column: 2 / -2;
    }

    @media screen and (max-width: 980px) {
        .testimonial blockquote {
            grid-column: 1 / -1;
        }

        .testimonial p.up-4:nth-child(odd) {
            grid-column: 1 / -1;
        }

        .testimonial p.up-4:nth-child(even) {
            grid-column: 1 / -1;
        }
    }

    @media screen and (max-width:760px) {
        .testimonial {
            background-image: linear-gradient(180deg, #f5f5f5 calc(3rem + 45%), #ffffff calc(3rem + 45%));
        }

        .testimonial .text p.up-4,
        .testimonial .text h2 {
            display: none;
        }

        .here-you-will-mobile {
            display: block;
        }
    }

    @media screen and (max-width:640px) {
        .testimonial .video {
            grid-column: 2 / -2;
        }

        .testimonial .text {
            grid-column: 2 / -2;
        }

        .testimonial blockquote {
            height: auto;
            margin-bottom:40px;
            text-align: left;
        }
    }





    .button.combo {
        line-height: 1.6;
        border: none;
        display: block;      
        appearance: none;
        background-repeat: no-repeat, repeat;
        background-position: right 0.7em top 50%, 0 0;
        background-size: 0.65em auto, 100%;
        background-image: url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E);
    }

    .what-we-do {
        background: #2D2D2D;
        color: #ffffff;
    }

    .what-we-do .text {
        grid-column: 2 / 9;
        font-size: 16px;
    }


    .what-we-do h3 {
        color:#ffffff;
    }

    .what-we-do h3 + p {
        font-size: 16px;
        line-height: 23px;
        max-width: 60%;
    }

    .what-we-do .carousel {
        grid-column: 11 / 21;
        display: flex;
        scroll-snap-type: x mandatory;
        overflow-x: hidden;
        scroll-behavior: smooth;
        -ms-overflow-style: none;
    }

    .what-we-do .carousel::-webkit-scrollbar {
        display: none;
    }


    .what-we-do .carousel-item {
        width:100%;
        flex-shrink: 0;
        scroll-snap-align: start;
        position: relative;
        margin:1px;
    }

    .what-we-do .carousel-item .image {
        width: 100%;
        height: 100%;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center center;
        opacity: 0.7;
    }

    .what-we-do .carousel-item .text {
        position: absolute;
        display: flex;
        flex-direction: column;
        z-index: 1;
        bottom: 0;
        height: 40%;
        background-image: linear-gradient(180deg, rgba(45,45,45,0), rgba(45,45,45,0.9));
        padding: 40px;
    }

    .what-we-do .carousel-item .text h6 {
        font-size: 11px;
        color: white;
        margin: auto auto 0 0;
    }

    .what-we-do .carousel-item .text h4 {
        color:white;
        margin: 25px auto 0 0;
    }

    .what-we-do .carousel-item .text p {
        color:white;
        font-size: 16px;
        line-height: 23px;
        max-width: 80%;
        margin: 10px auto 0 0;
    }

    .what-we-do ul {
        counter-increment: carousel;
        counter-set: carousel;
        list-style: none;
    }

    .what-we-do ul li {
        position: relative;
        padding-left: 35px;
        margin-bottom: 20px;
        margin-left: 0;
    }

    .what-we-do ul li a {
        font-size: 21px;
        font-weight: 300;
        color: white;
    }

    .what-we-do ul li a:hover::after  {
        height: 0;
    }

    .what-we-do ul li.active {
        color:var(--blue);
    }
    .what-we-do ul li.active a {
        color:var(--blue);
    }

    .what-we-do ul li::before {
        counter-increment: carousel;
        content: "0" counter(carousel);
        font-size: 11px;
        position: absolute;
        left: 0;
        bottom: 2px;
    }


    @media screen and (max-width:980px) {

        .what-we-do {
                padding-bottom: 3rem;
        }

        .what-we-do .text {
            grid-column: 1 / 11;
        }

        .what-we-do .carousel {
            grid-column: 12 / -1;
        }

        .what-we-do .carousel-item .text p {
            max-width: none;
        }
    }

    @media screen and (max-width:640px) {
        .what-we-do .text {
            grid-column: 2 / -2;
        }

        .what-we-do .carousel {
            display: none;
        }
    }



    .path-ways h2 {
        grid-column: 2 / 14;
        margin-bottom: 0;
    }

    .path-ways p {
        grid-column: 15 / 20;
        margin: auto auto 9px 0;
    }

    .path-ways .path {
        grid-row:2;
        margin: 80px auto auto auto;
        border-radius: 5px;
        background: #2D2D2D;
        position: relative;
        box-shadow: 0px 0px 24px rgba(45, 45, 45, 0.25);
        transition: all 0.25s ease;
    }

    .path-ways .path:hover {
        box-shadow: 0px 0px 24px rgba(45, 45, 45, 0.55);
    }

    .path-ways .path img {
        border-top-left-radius: 5px;
        border-top-right-radius: 5px;
    }

    .path-ways .path .img-wrapper {
        position: relative;
    }

    .path-ways .path .text-overlay {
        background-image: linear-gradient(180deg, transparent, rgba(45,45,45,0.9));
        padding: 36px 24px 6px 24px;
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
    }

    .path-ways .path .text-overlay h6 {
        color:white;
        font-family: monospace;
        font-weight: 100;
        font-size: 14px;
    }

    .path-ways .path .text-overlay h3 {
        color: white;
        margin: 10px 0 24px 0;
        font-size: 48px;
    }

    .path-ways .path .text {
        padding: 24px 24px 12px 24px;
        color: white;
        font-weight: 300;
    }

    .path-ways .path .text p {
        font-size: 18px;
    }

    .path-ways .path .text p:last-of-type {
        font-size: 16px;
        margin-top: 24px;
    }



    .path-ways .path.active-mil {
        grid-column: 3 / 8;
        margin-top: 140px;
    }

    .path-ways .path.reservist {
        grid-column: 9 / 14;
    }

    .path-ways .path.civilian {
        grid-column: 15 / 20;
         margin-top: 160px;
    }

    @media screen and (max-width:980px) {

        .path-ways h2 {
            grid-column: 2 / 17;
        }

        .path-ways p {
            grid-column: 17 / -2;
        }
 

        .path-ways .grid-container {
            grid-template-columns: repeat(23, 1fr);
        }

         .path-ways .path.active-mil {
            grid-column: 1 / 8;
            margin-top: 140px;
        }

        .path-ways .path.reservist {
            grid-column: 9 / 16;
        }

        .path-ways .path.civilian {
            grid-column: 17 / -1;
            margin-top: 160px;
        }

        .path-ways .path .text-overlay h3 {
            font-size: 36px;
        }
    }

    @media screen and (max-width:760px) {
         .path-ways h2 {
            grid-column: 2 / 18;
            margin-bottom: 16px;
        }

        .path-ways p {
            grid-column: 2 / 14;
        }

        .path-ways .path {
            grid-row: 3;
        }

         .path-ways .path .text-overlay h3 {
            font-size: 28px;
            margin-top: 0px;
        }
    }

    @media screen and (max-width:640px) {
         .path-ways h2 {
            grid-column: 2 / -2;
            margin-bottom: 16px;
            grid-row: 1;
        }

        .path-ways p {
            grid-column: 2 / -2;
            grid-row: 2;
        }

        .path-ways .path.active-mil,
        .path-ways .path.reservist,
        .path-ways .path.civilian {
            grid-row: auto;
            grid-column: 2 / -2;
            margin-top: 40px;
        }

        .path-ways .path .text-overlay {
            padding:26px 14px 6px 14px;
        }

        .path-ways .path a {
            display: flex;
        }

        .path-ways .path .img-wrapper {
            flex:1;
        }

        .path-ways .path .text {
            flex:2;
        }
    }



    .faq h2 {
        grid-column: 2 / -2;
        margin-bottom: 12px;
    }

    .faq h2 + p {
        grid-column: 2 / 9;
        margin: 6px auto auto auto;
        max-width: none;
    }

    .faq dd {
        grid-column: 2 / -2;
        display:grid;
        margin: 60px 0 40px 0;
        grid-template-columns: repeat(3, minmax(250px, 30%));
        grid-template-rows: repeat(1, auto);
        row-gap: 36px;
        column-gap: 60px;
    }

    @media screen and (max-width:1100px) {
        .faq h2 + p {
            grid-column: 2 / 15;
        }

        .faq dd {
            grid-template-columns: repeat(2, minmax(250px, 50%));
            row-gap: 36px;
            column-gap: 40px;
        }
    }

     @media screen and (max-width:700px) {
        .faq dd {
            grid-template-columns: 100%;
            row-gap: 36px;
            column-gap: 0px;
        }
    }

    .faq dd dl h6 {
        color: #2d2d2d;
        float: none;
        max-width: none;
    }

    .faq dd dl p {
        max-width: none;
        margin: 0.5rem auto;;
    }


    .only-the-best {
        background-color: #233B6E;
        border-bottom: solid 1px #ffffff;
        padding-bottom: 120px;
    }

    .only-the-best img {
        grid-column: 2 / -6;
    }

    .only-the-best .text {
        grid-row: 2;
        grid-column: 15 / 20;
        color: white;
    }

    .only-the-best .button.combo {
        background-image: url(data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23ffffff%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E);
    }

    @media screen and (max-width:980px) {
        .only-the-best .text {
            grid-column: 13 / 20;
        }
    }

    @media screen and (max-width:760px) {
        .only-the-best .text {
            grid-column: 11 / -2;
        }
    }

     @media screen and (max-width:640px) {
        .only-the-best .text {
            grid-column: 2 / -2;
        }
    }

</style>
