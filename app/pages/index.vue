<template>

<main id="maincontent" tabindex="-1">
    <header>
        <p class="sr-only">Silhouette of a service member directing drones beside a robotic dog, with a satellite, an aircraft, and a missile trail in the night sky.</p>
        <div class="r-header">
            <div class="text">
                <p class="mono eyebrow">We Are - The Department of War Innovation Unit</p>
                <h1>Converting Capitalism Into Combat Power</h1>
                <!--<div class="outline"></div>-->            
            </div>
        </div>
    </header>

    <section class="r-black">
        <div class="overmatch">
            <p class="i-lead">"DIU is the Department's innovation pointman...the primary interface with the non-traditional ecosystem. Its mission is to convert entrepreneurial products into tangible combat power." &mdash; Pete Hegseth, 57th Secretary of War</p>

            <div class="r-slider-container">
                    <!--<h6 class="mono">OPEN PATHWAYS TO WORKING WITH US</h6>-->
                    <h2 class="sr-only">Open pathways to working with DIU</h2>
                    <p class="mono eyebrow">In Progress</p>
                    <p id="pathway-slider-help" class="sr-only">Use the left and right arrow keys to scroll these pathways when this area is focused. Each pathway is a link.</p>
                    <div
                        id="r-slider-id"
                        class="r-slider-overflow"
                        role="region"
                        aria-label="Open pathways to working with DIU"
                        aria-describedby="pathway-slider-help"
                        tabindex="0"
                    >
                        <div class="r-slider">
                            <nuxt-link v-for="item in aois" v-bind:key="item.sys_id" :to="'/work-with-us/submit-solution/' + item.number" draggable="false" class="r-slide">
                                <div class="r-slide-text">
                                    <p class="mono eyebrow">{{ portfolioName(item.portfolio_id,item.u_project_type) }}</p>
                                    <p>{{ item.u_aoi_title }}</p>
                                </div>
                                <div class="r-slide-action mono" aria-hidden="true"></div>
                            </nuxt-link>

                            <nuxt-link to="/work-with-us/company-interest" draggable="false" class="r-slide alt">
                                <div class="r-slide-text">
                                    <p class="mono eyebrow">Connect with Us</p>
                                    <p>Interested in connecting with DIU? Share your company interest.</p>
                                </div>
                                <div class="r-slide-action mono" aria-hidden="true"></div>
                            </nuxt-link>
                        </div>
                    </div>
                </div>
        </div>
    </section>

    <!--
    <section class="r-black">
        <div class="overmatch">
            <h2>Adversarial Overmatch at the Speed of Commercial Innovation.</h2>
            <p>We bridge the gap between commercial breakthroughs and the front line, transitioning high-impact technology to the warfighter in months, not years.</p>
        </div>

        <div style="margin-bottom:60px;"></div>
    </section>
    -->

    <section class="r-black">
        <div class="leadership">
            <p class="mono eyebrow">Our Leadership</p>
            <h2>We bring experience from both the commercial sector and the joint force.</h2>
            <div class="member-blocks">    
                <div class="member">
                    <nuxt-link to="/team/travis-metz">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/3VwH51pFg3iBa0mlLvraym/bd536b4ccb90ed76dba7675c9b1963be/TRAVIS_METZ.jpg" alt="" />
                        <p><strong>Travis Metz</strong><br/>Acting DIU Director</p>
                    </nuxt-link>
                </div>
                <div class="member">
                    <nuxt-link to="/team/matt-shortal">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/5AFe5EVak60jHN1sU1bynp/f69fbeae86486f92c2f14da98c0376df/Shortal_Matthew2.jpg" alt="" />
                        <p><strong>Matthew Shortal</strong><br/>Principal Deputy Director and Chief Commercial Officer</p>
                    </nuxt-link>
                </div>
                <div class="member">
                    <nuxt-link to="/team/joseph-kunkel">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/3RAG6cJRdYfePoWI3fJyyH/0e55a00256886c9db056cfceb1c6dab9/Solo_headshot__1_.jpeg" alt="" />
                        <p><strong>Joseph Kunkel</strong><br/>Deputy Director, Military</p>
                    </nuxt-link>
                </div>
            </div>
            <div class="member-blocks">
                <div class="member">
                    <nuxt-link to="/team/jay-alonzo">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/lDFfsyTWvzQzJH0QQfhS0/0c1d8d037b99a09accc3aef9c2debb75/Alonzo_James__1_.jpg" alt="" />
                        <p><strong>Jay Alonzo</strong><br/>Chief Financial Officer</p>
                    </nuxt-link>
                </div>
                <div class="member">
                     <nuxt-link to="/team/sarah-pearson">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/sarah-p-headshot.jpeg" alt="" />
                        <p><strong>Sarah Pearson</strong><br/>Chief of Strategic Initiatives</p>
                    </nuxt-link>
                </div>
                <div class="member">
                    <nuxt-link to="/team/chris-murphy">
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/chris-murphy.png" alt="" />
                        <p><strong>Chris Murphy</strong><br/>Chief Technology Officer</p>
                    </nuxt-link>
                </div>
                <div class="member">
                    
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/mattc.jpg" alt="" />
                        <p><strong>Matt Cook</strong><br/>Chief Materiel Officer</p>
                   
                </div>
                <div class="member">
                    <nuxt-link to="/team/cherissa-tamayori">
                        <img src="https://images.ctfassets.net/3nanhbfkr0pc/74g9C3VJp1cZuh5ErVl39f/bd2973c1a438980dff00ff379b2d0605/Cherissa_Photo_2.jpeg" alt="" />
                        <p><strong>Cherissa Tamayori</strong><br/>Director, Acquisitions</p>
                    </nuxt-link>
                </div>
                <div class="member">
                    
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/tabbie-headshot.jpeg" alt="" />
                        <p><strong>Tabitha Kinchen</strong><br/>Director of Portfolio Operations</p>
                    
                </div>
                <div class="member">
                    
                        <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/laurah.jpeg" alt="" />
                        <p><strong>Laura Hunnewell</strong><br/>Chief of Staff, DC</p>
                    
                </div>
            </div>
        </div>
    </section>

    <section class="r-black">
        <div class="leadership portfolios">
            <h2>Portfolios</h2>
            <div class="member-blocks">    
                <div class="member">
                    <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/5bOQaMRMqp5LLtuAFymaiK/54282e2e6ed2aa253535ec8633fea637/David_Payne_headshot.png" alt="" />
                    <p><strong>Dr. David Payne</strong><br/>Kill Web</p>
                </div>
                <div class="member">
                    <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/jarredc.png" alt="" />
                    <p><strong>Jarred Conley</strong><br/>Autonomous Warfare</p>
                </div>
                <div class="member">
                <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/chris-murphy.png" alt="" />
                <p><strong>Chris Murphy</strong><br/>10x</p>
                </div>
                <div class="member">
                    <img src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/1ddNzSKIme5L8KsDucQbVb/fd869f15ab2c3e86f227c1fc728143bf/Screenshot_2026-03-11_at_9.42.55%C3%A2__AM.png" alt="" />
                    <p><strong>Maria "Masha" Danilova</strong><br/>Super Intelligence</p>
                </div>
            </div>
        </div>
    </section>

    <section class="r-black">
        <!--
        <div class="technology-areas">
            <h3>Technology Areas Where We Overmatch Threats and Deliver Capability at Scale.</h3>
            <p class="mono">From Commercial Breakthrough to Warfighter Reality</p>
        </div>
        -->

        <h2 class="sr-only">Technology areas</h2>
        <BasePortfolioTiles />
    </section>

    <!--
    <section class="r-black r-quote-section">
        <div class="r-quote-container">
            <div class="r-quote">
                <p class="r-lead">This is about whether our warriors fight with yesterday's tools or they fight over-matching our adversaries using tomorrow's technologies&hellip; We will do it — and we must do it at wartime speed&hellip; [DIU] delivers war-fighting advantages faster than others can adapt.</p>
                <div class="r-quote-action">
                    <p class="r-cite">Pete Hegseth, Secretary of War</p>
                    <p class="r-location mono">MEMO — Transforming the Defense Innovation Ecosystem to Accelerate Warfighting Advantage</p>
                    <a href="#" class="button">Read the Memo</a>
                </div>
            </div>
        </div>
    </section>
    -->

    <section class="r-steel r-cso-process">
        <div class="r-cso-process-container">
            <div class="r-cso-intro">
                <h2>Scaling at the Speed of Relevance.</h2>
                <div class="r-cso-details">
                    <p>We move in months by leveraging Other Transaction (OT) authority, we bypass legacy "drag" to award prototype contracts <strong>in as few as 60 to 90 days.</strong></p>
                    <p>Our Commercial Solutions Opening (CSO) isn't a science fair, it is a fast lane designed to turn commercial breakthroughs into fielded military power.</p>
                    <a href="https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/CSO-Guide-2026.pdf" class="button">Get the CSO Playbook (PDF)</a>
                </div>
            </div>
        </div>
        
        <div class="r-cso-process-graph" role="list" aria-label="Commercial Solutions Opening process">
            <div class="r-cso-process-identify" role="listitem">
                <div class="r-cso-process-label">Identify</div>
                <div class="r-cso-process-detail">
                    <h3>Problem Curation Phase</h3>
                    <p>Receive, understand, and evaluate DoW partner problem sets.</p>
                </div>
            </div>
            <div class="r-cso-process-intake" role="listitem">
                <div class="r-cso-process-label">Intake</div>
                <div class="r-cso-process-detail">
                    <h3>CSO Phase</h3>
                    <p>Solicit, evaluate, and select proposals.</p>
                </div>
            </div>
            <div class="r-cso-process-implement" role="listitem">
                <div class="r-cso-process-label">Implement</div>
                <div class="r-cso-process-detail">
                    <h3>Prototype &amp; Scale</h3>
                    <p>Execute and award.</p>
                </div>
            </div>
        </div>

        <div class="r-cso-benifits-container">
            <div class="r-cso-benifits-intro">
                <h2>Removing the Friction from Innovation.</h2>
            </div>
            <div class="r-cso-benifits">
                <div class="r-cso-benifit">
                    <h3>Fast-Track Awards</h3>
                    <p>Evaluation to contract in a fraction of the time of standard acquisition. <small>We operate at commercial tempo to outpace the threat.</small></p>
                </div>
                <div class="r-cso-benifit">
                    <h3>Built for Non-Traditionals</h3>
                    <p>We use 5-page solution briefs and virtual pitches, not 100-page proposals.<small>We lower the barrier to entry for the world's best tech.</small></p>
                </div>
                <div class="r-cso-benifit">
                    <h3>A Clear Path to Production</h3>
                    <p>Successful prototypes have a direct, non-competitive "on-ramp" to full-scale production contracts.<small>We solve for the 'Valley of Death' with direct-to-field pathways.</small></p>
                </div>
            </div>
        </div>
    </section>

    <section class="r-cta">
        <div class="r-cta-container">
            <h2 class="mono eyebrow">Submit Your Solution</h2>
            <div class="r-cta-intro">
                <p>The mission is urgent, and we are your pathway. Whether you're a startup with a breakthrough or a warfighter with a gap, let's deliver the overmatch our warriors deserve.</p>
            </div>

            <div class="r-cta-hline"></div>

            <div class="r-cta-action-box">
                <p>Have a solution for our most critical gaps?</p>
                <div class="r-cta-action">
                    <p><nuxt-link to="/work-with-us/open-solicitations">View Open Solicitations</nuxt-link></p>
                </div>
            </div>

            <div class="r-cta-hline-two"></div>

            <div class="r-cta-sup-info">
                <div class="r-cta-credit mono">"Cassowary Vex" Suborbital Launch of Hypersonic Test Platform / Feb 2026</div>
                <div class="r-cta-credit">
                    <nuxt-link to="/latest/cassowary-vex-mission-success-diu-achieves-suborbital-launch-of-hypersonic" class="button mono">Cassowary Vex project spotlight &nearrow;</nuxt-link>
                </div>
            </div>
        </div>
    </section>

</main>

</template>

<script setup>
definePageMeta({ layout: 'redux' })

const site = useSiteData()
const aois = computed(() => site.aois.value || [])

usePageSeo()

function portfolioName (id, project_type) {
  switch (id) {
    case 'a0Lt0000005dTyIEAU':
      return 'Autonomous Warfare'
    case 'a0Lcr000004sxf7EAA':
      return '10x'
    case 'a0Lcr000004sxK9EAI':
      return 'Kill Web'
    case 'a0Lcr000006Mb5VEAS':
      return 'Bridge'
    case 'a0Lt0000005dTy7EAE':
      return 'Super Intelligence'
    default:
      if (project_type == '4022 OT - CLASS ACT') return '4022 OT - CLASS ACT'
      else if (project_type == '2374a Prize Challenge') return '2374a Prize Challenge'
      else return 'Commercial Solutions Openings (CSO)'
  }
}

onMounted(() => {
  if (import.meta.client) {
    const sliderContainer = document.querySelector('.r-slider-overflow')
    if (!sliderContainer) return

    let isDown = false
    let startX
    let scrollLeft

    let downX = 0
    let downY = 0

    sliderContainer.addEventListener('dragstart', (e) => e.preventDefault())

    sliderContainer.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      e.preventDefault()
      const direction = e.key === 'ArrowRight' ? 1 : -1
      sliderContainer.scrollBy({ left: direction * 280, behavior: 'smooth' })
    })

    sliderContainer.addEventListener('mousedown', (e) => {
      isDown = true
      sliderContainer.style.scrollSnapType = 'none'

      downX = e.pageX
      downY = e.pageY

      startX = e.pageX - sliderContainer.offsetLeft
      scrollLeft = sliderContainer.scrollLeft

      sliderContainer.classList.add('dragging')
    })

    sliderContainer.addEventListener('mousemove', (e) => {
      if (!isDown) return
      e.preventDefault()

      const x = e.pageX - sliderContainer.offsetLeft
      const walk = (x - startX) * 1.5
      sliderContainer.scrollLeft = scrollLeft - walk
    })

    sliderContainer.addEventListener('click', (e) => {
      const moveX = Math.abs(e.pageX - downX)
      const moveY = Math.abs(e.pageY - downY)

      if (moveX > 6 || moveY > 6) {
        e.preventDefault()
        e.stopPropagation()
      }
    }, { capture: true })

    const resetDragState = () => {
      if (!isDown) return
      isDown = false
      sliderContainer.style.scrollSnapType = 'x mandatory'
      sliderContainer.classList.remove('dragging')
    }

    window.addEventListener('mouseup', resetDragState)
    sliderContainer.addEventListener('mouseleave', resetDragState)
  }
})
</script>


<style scoped>

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

#maincontent:focus {
    outline: none;
}

a:focus-visible,
:deep(a:focus-visible),
.r-slider-overflow:focus-visible {
    outline: 3px solid #ffcc00;
    outline-offset: 3px;
    box-shadow: 0 0 0 6px var(--black);
}

.r-cta {
    background-image: linear-gradient(180deg, rgba(2, 12, 15, 0.7) 0%, rgba(2, 12, 15, 0.35) 45%, rgba(2, 12, 15, 0.2) 100%), url('/images/3.0/home/rocket.jpg');
    background-size: cover;
    background-position: bottom;
    aspect-ratio: 4 / 3;
}

.r-cta-container {
    width: 100%;
    max-width: 84rem;
    margin: 80px auto auto auto;
    display: grid;
    grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px
}

.r-cta .eyebrow {
    grid-row: 1;
    grid-column: 2 / 3;
    color: var(--white);
    margin-top: 1.8571em;
    margin-bottom: 0;
    line-height: 1.4;
    max-width: none;
    font-weight: 400;
    justify-self: start;
    background-color: rgba(2, 12, 15, 0.92);
    padding: 0.35rem 0.6rem;
}

.r-cta-intro {
    grid-row: 1;
    grid-column: 5 / 8;
    margin-bottom: 80px;
}

.r-cta-intro p {
    font-size: 28px;
    line-height: 1.4;
    text-indent: 80px;
    color: var(--white);
    background-color: rgba(2, 12, 15, 0.92);
    padding: 0.75rem 1rem;
}

.r-cta-hline {
    border-top: solid 1px rgba(255,255,255,0.1);
    grid-row: 2;
    grid-column: 2 / -1;
    height: 1px;
}

.r-cta-action-box { 
    grid-row: 3;
    grid-column: 2 / 4;
    background-color: var(--blue);
    color: var(--white);
}

.r-cta-action-box > p {
    font-size: 28px;
    line-height: 36px;
    padding: 40px;
    max-width: 70%;
}

.r-cta-action-box .r-cta-action {
    border-top: solid 1px var(--black);
    width: 100%;
    position: relative;
}

.r-cta-action-box .r-cta-action p {
    padding: 20px 0px 0px 40px;
    font-size: 18px;
}

.r-cta-action-box .r-cta-action p a {
    color:var(--white);
    font-weight: inherit;
}

.r-cta-action-box .r-cta-action p a::after {
    content: none;
}

.r-cta-action-box .r-cta-action::after {
    content: "\2197\FE0E";
    font-family: "RobotoMono";
    position: absolute;
    text-align: center;
    right: 0;
    top: 0;
    border-left: solid 1px var(--black);
    aspect-ratio: 1 / 1;
    bottom: -1.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.r-cta-hline-two {
    border-top: solid 1px rgba(255,255,255,0.1);
    grid-row: 4;
    grid-column: 2 / -1;
    height: 1px;
}

.r-cta-sup-info {
    grid-row: 5;
    color: var(--white);
    grid-column: 7 / -2;
    margin-top: 40px;
    background-color: rgba(2, 12, 15, 0.92);
    padding: 1rem;
}


@media screen and (max-width:1100px) {
    .r-cta {
        padding: 1.5rem 1rem 1rem 1rem;
    }
    
    .r-cta .eyebrow {
        grid-column: 1 / -1;
        margin-bottom: 20px;
    }

    .r-cta-intro {
        grid-column: 1 / -1;
        grid-row: 2;
    }

    .r-cta-intro p {
        text-indent: 0;
    }

    .r-cta-hline,
    .r-cta-hline-two {
        display: none;
    }

    .r-cta-sup-info {
        grid-row: 3;
        grid-column: 1 / 6;
    }

    .r-cta-action-box {
        grid-row: 4;
        grid-column: 1 / -1;
        margin-top: 80px;
    }
}







.r-cso-process {
    background-color: var(--steel);
    padding-bottom: 0;
}

.r-cso-process-container {
    width: 100%;
    max-width: 84rem;
    margin: 60px auto 60px auto;
}

.r-cso-intro {
    display: grid;
    grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
}

.r-cso-intro h2 {
    grid-column: 2 / 5;
    font-size: 44px;
    line-height: 55px;
    margin-top: 0;
    margin-right: 10px;
}

.r-cso-details {
    grid-column: 5 / -2;
}

.r-cso-details a.button {
    display: inline-block;
    color: var(--white);
    background-color: var(--blue);
    outline: 2px solid var(--black);
    margin-left: 0;
    margin-right: 0;
    padding: 0.9rem 1.3rem;
}

.r-cso-details a.button::before,
.r-cso-details a.button::after {
    content: none;
}



.r-cso-process-graph {
    display: flex;
    width: calc(100% - 20px);
    max-width: 84rem;
    margin: 80px auto 80px auto;
    border: solid 1px;
    border-radius: 200px;
    padding: 2px;
    gap: 20px;
}

.r-cso-process-implement,
.r-cso-process-intake,
.r-cso-process-identify {
    flex: 1;
    display: flex;
    gap: 20px;
}

.r-cso-process-implement {
    flex-direction: row-reverse;
}


.r-cso-process-label {
    aspect-ratio: 1 / 1;
    border-radius: 100%;
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: uppercase;
    font-size: 16px;
    font-weight: 600;
    text-align: center;
}

.r-cso-process-identify .r-cso-process-label { background-color: var(--black); color: var(--white); }
.r-cso-process-intake .r-cso-process-label { color: var(--black); outline: dashed 1px var(--black); margin: 4px; }
.r-cso-process-implement .r-cso-process-label { background-color: var(--blue); color: var(--white); }

.r-cso-process-intake {
    border: dashed 1px var(--black);
    border-radius: 200px;
}

.r-cso-process-implement .r-cso-process-detail { text-align: right; }

.r-cso-process-detail {
    margin: auto;
    flex: 1;
    padding: 0 10px 0 0;
}

.r-cso-process-detail h3 {
    font-size: 17px;
    line-height: 1.4;
    margin: auto;
    color: var(--black);
}

.r-cso-process-detail p {
    font-size: 13px;
    line-height: 1.5;
    margin-bottom: 0;
    color: var(--black);
}


@media screen and (max-width:900px) {
    .r-cso-process {
        padding: 1.5rem 1rem 1rem 1rem;
    }

    .r-cso-process-container {
        margin: 0px auto 60px auto;
    }

    .r-cso-intro h2 {
        grid-column: 1 / -1;
        font-size: 28px;
        line-height: 36px;
    }

    .r-cso-details {
        grid-column: 1 / -1;
    }

    .r-cso-process-graph {
        flex-wrap: wrap;
        border: none;
    }

    .r-cso-process-identify,
    .r-cso-process-intake,
    .r-cso-process-implement {
        flex: 100%;
    }

    .r-cso-process-implement {
        flex-direction: row;
    }

    .r-cso-process-implement .r-cso-process-detail {
        text-align: left;
    }

}



.r-cso-benifits-container {
    width: 100%;
    max-width: 84rem;
    margin: auto;
}

.r-cso-benifits-intro {
    display: grid;
    grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
}

.r-cso-benifits-intro h2 {
    font-size: 36px;
    grid-column: 2 / -1;
}

.r-cso-benifits {
    display: flex;
    flex-wrap: wrap;
    border-top: solid 1px var(--black);
}

.r-cso-benifit {
    flex: 1;
    padding: 40px;
}

.r-cso-benifit:nth-child(2) {
    border-left: solid 1px var(--black);
    border-right: solid 1px var(--black);
}

.r-cso-benifit h3 {
    font-size: 28px;
    margin-top: 0;
    line-height: 32px;
    margin-bottom: 13px;
}

.r-cso-benifit small {
    font-weight: bold;
    display: block;
    margin-top: 20px;
}


@media screen and (max-width:900px) {
    .r-cso-benifits-intro h2 {
        font-size: 31px;
        grid-column: 1 / -1;
    }

    .r-cso-benifits {
        flex-wrap: wrap;
        border-top: none;
    }

    .r-cso-benifit {
        flex: 100%;
    }

    .r-cso-benifit:nth-child(2) {
        border-left: none;
        border-right: none;
        border-top: solid 1px var(--black);
        border-bottom: solid 1px var(--black);
    }

    .r-cso-process-detail {
        flex: 2;
    }
}





.btn-metal-silver {
    position: relative;
    overflow: hidden;
    font-weight: bold;
    text-shadow: 0 -1px 0 rgb(0 0 0 / 80%);
    border-radius: 2px;
    border: 1px solid #374449;
    padding: 4px;
    width: 100%;
    max-width: 84rem;
    margin: 20px auto;
    background: linear-gradient(45deg,
    #3a474c 0%,
    #2c363a 25%,
    #242c2f 70%);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 -2px 5px rgba(0, 0, 0, 0.15);
    transition: transform 0.1s ease, box-shadow 0.1s ease;
}

/* 2. THE SHIMMER GLINT LAYER */
.btn-metal-silver::before {
  content: '';
  position: absolute;
  top: 0;
  left: -150%;
  width: 100%;
  height: 100%;

  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.4) 30%,
    rgba(255, 255, 255, 0.7) 50%,
    rgba(255, 255, 255, 0.4) 70%,
    rgba(255, 255, 255, 0) 100%
  );
  
  transform: skewX(-25deg); 
}

@media (hover:hover) { 
    .btn-metal-silver:hover::before {
        animation: metalShimmer 0.75s ease-in-out forwards;
    }

    .btn-metal-silver:hover::after {
        content: normal;
    }
}

.tech-areas-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: auto 1fr;
    gap: 20px;
    margin: auto;
    padding: 0 40px;
    max-width: 82rem;
}

.o-container {
    display: grid;
    grid-template-columns: 10px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 10px;
    border-radius: 4px;
    padding: 1px 1px 20px 1px;
    grid-column: span 3;
    gap: 20px;
    margin-bottom: 0;
}

.o-container img {
    grid-column: 1 / -1;
    border-radius: 2px;
    width: 100%;
    height: 200px;
    object-fit: cover;
    object-position: center;
}

.btn-metal-silver h3 {
    font-size: 43px;
    margin: 0;
    line-height: 51px;
    color: var(--white);
    grid-column: 2 / -2;
}

.btn-metal-silver h3 small {
    font-size: 50%;
}

.btn-metal-silver p {
    margin: 0 0 auto 0;
    font-size: 16px;
    grid-column: 2 / -2;
    color: var(--white);
}

/* The math to sweep the glint from left to right */
@keyframes metalShimmer {
  0% {
    left: -150%;
  }
  100% {
    left: 150%;
  }
}

/* Pressed State */
.btn-metal-silver:active {
  transform: translateY(2px);
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.2), 
    inset 0 2px 5px rgba(0, 0, 0, 0.4); 
}

@media screen and (min-width:1001px) {
        
    .crosscutter {
        grid-column: 1 / -1;
        max-width: none;
        padding: 0;
        grid-template-columns: 10px 1fr 1fr 1fr 1fr 1fr 1fr;
        margin-top: 0;
    }

    .crosscutter img {
        grid-column: 6 / -1;
        grid-row: 1;
        object-fit: cover;
        height: 200px;
        object-position: top;
        padding-top: 1px;
    }

    .crosscutter .text {
        grid-column: 2 / 6;
        grid-row: 1;
        align-self: center;
    }
}


@media screen and (max-width:1000px) {

    .o-container {
        padding: 1px 1px 20px 1px;
        grid-column: 1 / -1;
        gap: 20px;
    }

    .crosscutter .text {
        grid-column: 2 / -2;
        grid-row: 2;
    }

    .crosscutter img {
        object-position: top;
    }

    .btn-metal-silver h3 {
        font-size: 31px;
        margin: 20px 0 0 0;
        color: var(--white);
        grid-column: 2 / -2;
        grid-row: 2;
    }

    .btn-metal-silver p {
        margin: 0 0 20px 0;
        font-size: 16px;
        grid-column: 2 / -2;
        grid-row: 3;
    }
}





    header {
        background-image: linear-gradient(180deg, rgba(2, 12, 15, 0.55) 0%, rgba(2, 12, 15, 0.2) 40%, rgba(2, 12, 15, 0.65) 100%), url('/images/3.0/home/bg.jpg');
        background-size: cover;
        background-position: top;
        aspect-ratio: 16 / 8;
        background-color: var(--black);
        padding-bottom: 0;
    }

    header h1 {
        color:var(--white);
        line-height: clamp(3rem, 6vw, 72px);
        font-size: clamp(2.5rem, 5vw, 65px);
    }

    header .r-header {
        max-width: 84rem;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    header .r-header .text {
        grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
        grid-template-rows: auto 1fr;
        gap: 20px 0px;
    }

    header .r-header .text .eyebrow,
    header .r-header .text h1 {
        grid-column: 2 / span 4;
        color: var(--white);
    }

    header .r-header .text .outline {
        grid-column: 1 / -1;
        height: 1px;
        grid-row: 3;
        background-color:rgba(0,0,0,0.25);
    }

    @media screen and (max-width:1000px) {
        header {
            margin-bottom: -20vh;
        }

        header .r-header {
            height: 60vh;
        }

        header .r-header .text .eyebrow {
            grid-column: 2 / -2;
        }

        header .r-header .text h1 {
            grid-column: 2 / -2;
        }
    }


    .r-slider-container {
        --r-slide:1;
        /*grid-row: 5;*/
        width: 100%;
        grid-column: 2 / -2;
    }

    .r-slider-container > .eyebrow {
        margin-top: 40px;
        margin-bottom: 20px;
        color: var(--white);
    }

    .r-slider-overflow {
        overflow-x: auto;
        scroll-behavior: smooth;
        scroll-snap-type: x mandatory;
        padding-right: 40px;
        cursor: grab;

        /* for mobile */
        -webkit-overflow-scrolling: touch; /* Forces ultra-smooth, momentum-based momentum scrolling on iOS Safari */
        touch-action: pan-x; 
    }

    .r-slider-overflow a,
    .r-slider-overflow .r-slide {
        cursor: pointer;
        user-select: none;
        color: var(--black);
    }

     .r-slider-overflow a::after {
        content: none;
        pointer-events: none;
     }

    .r-slider-overflow a {
        cursor: pointer;
        -webkit-user-drag: none; /* Safari, Chrome, and Modern Edge */
    }

    .r-slider-overflow.dragging,
    .r-slider-overflow.dragging * {
        cursor: grabbing !important; /* !important ensures child links don't steal the pointer back */
    }

    .r-slider-overflow::-webkit-scrollbar {
        display: none; 
    }

    .r-slider-container:has(.r-slider > :nth-child(2)) { --r-slide: 2; }
    .r-slider-container:has(.r-slider > :nth-child(3)) { --r-slide: 3; }
    .r-slider-container:has(.r-slider > :nth-child(4)) { --r-slide: 4; }
    .r-slider-container:has(.r-slider > :nth-child(5)) { --r-slide: 5; }
    .r-slider-container:has(.r-slider > :nth-child(6)) { --r-slide: 6; }
    .r-slider-container:has(.r-slider > :nth-child(7)) { --r-slide: 7; }
    .r-slider-container:has(.r-slider > :nth-child(8)) { --r-slide: 8; }
    .r-slider-container:has(.r-slider > :nth-child(9)) { --r-slide: 9; }
    .r-slider-container:has(.r-slider > :nth-child(10)) { --r-slide: 10; }
    .r-slider-container:has(.r-slider > :nth-child(11)) { --r-slide: 11; }
    .r-slider-container:has(.r-slider > :nth-child(12)) { --r-slide: 12; }
    .r-slider-container:has(.r-slider > :nth-child(13)) { --r-slide: 13; }
    .r-slider-container:has(.r-slider > :nth-child(14)) { --r-slide: 14; }

    .r-slider {
        position: relative;
        display: flex;
        flex-wrap: nowrap;
        gap: 20px;
        z-index: 1;
        width: calc(var(--r-slide) * 33%);
        counter-reset: slide-count;
    }

    .r-slider-container > .eyebrow::before { 
        counter-reset: slide-count calc(var(--r-slide) - 1);
        content: counter(slide-count) " ";
    }

    .r-slider-overflow a, 
    .r-slider-overflow img,
    .r-slide {
        -webkit-user-drag: none !important;
        user-select: none !important;
    }

    .r-slider > .r-slide {
        background-color: var(--steel);
        color: var(--black);
        display: flex;
        position: relative;
        flex: 1;
        min-width: 250px;
        counter-increment: slide-count;
        scroll-snap-align: start; 
        scroll-snap-stop: always;
        border-radius: 2px;
        border: 1px solid var(--black);
        box-shadow: 2px 2px 4px 0 rgba(0, 0, 0, 0.25);

        /*
        background: linear-gradient(45deg, var(--steel), #798f96);
        border-radius: 3px;
        text-shadow: inset #fff;
        border: 1px solid #374449;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -2px 5px rgba(0, 0, 0, 0.15);
        */
    }

    .r-slide.alt {
        background-color: var(--steel);
        color: var(--black);
    }

    .r-slider-overflow a.r-slide.alt {
        color: var(--black);
    }

    .r-slider .r-slide .r-slide-text {
        padding: 15px 10px 15px 20px;
        flex: 1;
    }

    .r-slider .r-slide .r-slide-text .eyebrow {
        color: var(--black);
        margin: 0 0 2px 0;
        font-size: 12px;
    }

    .r-slider .r-slide.alt .r-slide-text .eyebrow,
    .r-slider .r-slide.alt .r-slide-text p {
        color: var(--black);
    }

    .r-slider .r-slide .r-slide-text p {
        margin: 0;
        font-size: 18px;
        line-height: 24px;
    }

    .r-slider .r-slide .r-slide-action {
        position: relative;
        outline: solid 1px var(--black);
        height: 100%;
        width: 50px;
    }

    .r-slider > .r-slide .r-slide-action::before {
        content: "\2197\FE0E";
        position: absolute;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 50%;
        width: 100%;
        border-bottom: solid 1px var(--black);
        pointer-events: none;
    }

    .r-slider > .r-slide .r-slide-action::after {
        content: counter(slide-count, decimal-leading-zero);
        position: absolute;
        height: calc(50% - 1px);
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        top: 50%;
        pointer-events: none;
    }

    @media screen and (max-width:1000px) {
         .r-slider-container {
            grid-column: 1 / -1;
        }

        .r-slider .r-slide .r-slide-text p {
            font-size: 16px;
            line-height: 21px;
        }
    }




    section {
        margin-top: 0;
        margin-bottom: 0;
        padding-top: 60px;
    }

    .r-black {
        background-color: var(--black);
        color: var(--white);
    }

    .overmatch {
        max-width: 84rem;
        margin: auto;
        display: grid;
        grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 40px;
        grid-template-rows: auto 1fr;
        gap: 20px 0px;
    }

    .overmatch h2 {
        grid-column: 2 / 7;
        color: var(--white);
        font-size: 61px;
        line-height: 74px;
        align-self: end;
    }

    .overmatch .i-lead {
        grid-column: 2 / -2;
        font-size: 18px;
        line-height: 24px;
        position: relative;
        max-width: none;
        text-align: center;
    }


    @media screen and (max-width:1000px) {
        .overmatch h2 {
            font-size: 28px;
            line-height: 36px;
            grid-column: 1 / -1;
        }

        .overmatch .i-lead {
            grid-column: 1 / -1;
            font-size: 16px;
            line-height: 24px;
            position: relative;
            max-width: none;
            text-align: center;
        }
    }


    .technology-areas {
        max-width: 84rem;
        margin: auto;
        display: grid;
        grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 40px;
        grid-template-rows: auto 1fr;
        gap: 20px 0px;
    }

    .technology-areas h3 {
        color: var(--white);
        font-size: 44px;
        line-height: 55px;
        grid-column: 2 / 6;
    }

    .technology-areas p {
        grid-column: 7 / span 2;
        align-self: flex-end;
    }

    @media screen and (max-width:1000px) {
        .tech-areas-container {
            padding:0 10px;
            gap: 30px;
        }

        .btn-metal-silver {
            margin: 0;
        }

        .technology-areas h3 {
            font-size: 24px;
            line-height: 35px;
            grid-column: 1 / -1;
            grid-row: 2;
            margin-bottom: 20px;
            margin-top: 0;
        }

        .technology-areas p {
            align-self: flex-start;
            grid-column: 1 / -1;
            grid-row: 1;
            margin-bottom: 0;
        }
    }

    .leadership {
        max-width: calc(84rem - 80px);
        margin: auto;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
        grid-template-rows: auto 1fr;
        gap: 20px 40px;
        padding: 0 40px;
    }

     .leadership .eyebrow {
        grid-row: 1;
        color: var(--white);
        grid-column: 1 / 6;
        margin-top: 1.8571em;
        margin-bottom: 0;
     }

    .leadership h2 {
        color: var(--white);
        font-size: 34px;
        line-height: 45px;
        grid-column: 1 / 6;
    }

    .member-blocks {
        grid-column: 1 / -1;
        margin: auto;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
        grid-template-rows: auto 1fr;
        gap: 20px 40px;
    }

    .leadership.portfolios .member-blocks {
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
    }

    .member-blocks .member {
        grid-column: span 2;
    }

    .member-blocks .member img {
        aspect-ratio: 5 / 6;
        object-fit: cover;
        object-position: top;
        width: 100%;
    }

    .member-blocks .member a {
        color: var(--white);
    }

    .member-blocks .member a::after {
        content: none;
    }

    .member-blocks .member a strong {
        text-decoration: underline;
        text-underline-offset: 0.15em;
    }


    @media screen and (max-width:1000px) {
        .leadership,
        .leadership.portfolios .member-blocks,
        .member-blocks {
            grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
            gap: 20px;
            padding: 0;   
        }

        .leadership .eyebrow {
            grid-column: 1 / -1;
        }

        .leadership h2 {
            font-size: 24px;
            line-height: 35px;
            grid-column: 1 / -1;
        }

         .member-blocks .member {
            grid-column: span 4;
            grid-row: auto;
        }
    }


    .r-quote-section {
        margin-bottom: 0;
        padding-bottom: 1px;
    }

    .r-quote-container {
        background-image: url('/images/3.0/home/pete-h.png');
        background-size: contain;
        background-color: var(--black);
        display: flex;
        width: 100%;
        max-width: 1600px;
        margin: auto;
        background-position: right;
        background-repeat: no-repeat;
    }

    .r-quote {
        width: 100%;
        max-width: 84rem;
        margin: auto auto 40px auto;
        display: grid;
        grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 40px;
        padding-top: 40px;
    }

    .r-quote .r-lead {
        font-size:26px;
        line-height: 40px;
        font-weight: 200;
        grid-column: 2 / 6;
        position: relative;
        margin-bottom: 40px;
    }

     .r-quote .r-lead::after {
        content: '';
        width: 100vw;
        height: 1px;
        background-color: rgba(255, 255, 255, 0.2);
        position: absolute;
        bottom: -20px;
        left: -40px;
        max-width: 84rem;
     }

    .r-quote .r-lead::before {
        content: open-quote;
        position: absolute;
        left: 0px;
        font-size: 60px;
        transform: translateX(-120%);
        top: 10px;
    }

    .r-quote-action {
        grid-row: 2;
        grid-column: 2 / 5;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0 40px;
    }

    .r-quote-action .r-cite {
        flex: 100%;
        margin-bottom: 10px;
        position: relative;
    }

    .r-quote-action .r-cite::before {
        content: '-';
        position: absolute;
        transform: translateX(-110%);
    }

    .r-quote-action .r-location {
        flex: 1;
        margin: auto;
        line-height: 17px;
    }

    .r-quote-action .button {
        margin: auto;
        text-transform: uppercase;
        font-size: 13px;
        color: var(--black);
    }


    @media screen and (max-width:900px) {
        .r-quote-section {
            padding: 60px 0 1px 0;
        }
        
        .r-quote-container {
            background-position: bottom;
            background-size: cover;
        }

        .r-quote .r-lead {
            font-size: 18px;
            line-height: 23px;
            grid-column: 2 / -2;
        }

        .r-quote .r-lead::after {
            content: none;
        }

        .r-quote-action {
            grid-column: 2 / 7;
        }

        .r-quote-action .button {
            margin: 24px auto auto 0;
        }
    }

</style>