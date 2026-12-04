<template>
  <main :class="pageData.fields.classes">
    <template v-if="pageData.fields.header">
    <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
    </template>

    <section class="pathways-container">
        <div class="pathways">
            <div class="pathway title">
                <h4>Pathways through Commercial Solutions Openings (CSO)</h4>
                <div class="pill mono">{{ aois.length }} openings</div>
            </div>
            <div class="pathway title">
                <h4>Pathways through Challenges or Commercial Acceleration Opportunities</h4>
                <div class="pill mono">{{ caos.length }} openings</div>
            </div>

            <div class="pathway title">
                <h4>Pathways through our Bridge Program</h4>
                <div class="pill mono">{{ bridge.length }} openings</div>
            </div>

            <div class="pathway">
                <nuxt-link v-for="(item, index) in aois" v-bind:key="item.sys_id" :to="'/work-with-us/submit-solution/' + item.number" class="opportunity">
                    <h6 class="mono">{{ portfolioName(item.portfolio_id,item.u_project_type) }}</h6>
                    <p>{{ item.u_aoi_title }}</p>
                    <p class="mono">Closing: {{ item.u_aoi_close_date_string }}</p>
                    <div class="action-box">
                        <div class="arrow mono">&#8599;</div>
                        <div class="count mono">{{ String(index+1).padStart(2, '0') }}</div>
                    </div>
                </nuxt-link>

                <div v-if="aois.length === 0" class="opportunity closed">
                    <p>Currently, there are no opportunities open</p>
                </div>
            </div>

            <div class="pathway">
                <nuxt-link v-for="(item, index) in caos" v-bind:key="item.sys_id" :to="'/work-with-us/submit-solution/' + item.number" class="opportunity">
                    <h6 class="mono">{{ portfolioName(item.portfolio_id,item.u_project_type) }}</h6>
                    <p>{{ item.u_aoi_title }}</p>
                    <p class="mono">Closing: {{ item.u_aoi_close_date_string }}</p>
                    <div class="action-box">
                        <div class="arrow mono">&#8599;</div>
                        <div class="count mono">{{ String(index+1).padStart(2, '0') }}</div>
                    </div>
                </nuxt-link>

                <div v-if="caos.length === 0" class="opportunity closed">
                    <p>Currently, there are no opportunities open</p>
                </div>
            </div>

            <div class="pathway">
                <nuxt-link v-for="(item, index) in bridge" v-bind:key="item.sys_id" :to="'/work-with-us/submit-solution/' + item.number" class="opportunity">
                    <h6 class="mono">{{ portfolioName(item.portfolio_id,item.u_project_type) }}</h6>
                    <p>{{ item.u_aoi_title }}</p>
                    <p class="mono">Closing: {{ item.u_aoi_close_date_string }}</p>
                    <div class="action-box">
                        <div class="arrow mono">&#8599;</div>
                        <div class="count mono">{{ String(index+1).padStart(2, '0') }}</div>
                    </div>
                </nuxt-link>

                <div v-if="bridge.length === 0" class="opportunity closed">
                    <p>Currently, there are no opportunities open</p>
                </div>
            </div>

            <div class="pathway">
                <h6 class="mono">Who's this pathway for?</h6>
                <p>If your company has a proven track record of commercial viability with commercial off-the-shelf products and tech, you're in a great position to work with us. We actively work with companies both in the U.S. and internationally, across allied countries.</p>
                <h6 class="mono">How to submit</h6>
                <p>You can submit your technical solutions to posted solicitations under our Commercial Solutions Opening (CSO) process and Other Transaction (OT) authority - a fast, flexible way that allows us to competitively solicit proposals for DoD projects, often awarding within 60-90 days.</p>
            </div>

            <div class="pathway">
                <h6 class="mono">Who's this pathway for?</h6>
                <p>Commercial acceleration opportunities and challenges act as dual-use Open Solicitations and Prize Challenges designed to match private-sector tech with military needs. CAO's help companies scale into the defense market through fast prototyping. We regularly seek proposals from both U.S.- and internationally-based ventures just like you.</p>
                <h6 class="mono">How to submit</h6>
                <p>Apply through DIU's Challenges or Commercial Acceleration Opportunities to showcase your potential and get tailored support.</p>
            </div>
            
            <div class="pathway">
                <h6 class="mono">Who's this pathway for?</h6>
                <p>The Classified Access to Address Critical Technologies (CLASS ACT) program aims to expand the bench of top secret cleared nontraditional entities with technical capabilities available to the Department of War. This solicitation is seeking entities that help DoW counter unmanned systems in the maritime domain. Entities applying must ensure that each key management personnel has U.S. citizenship.</p>
                <h6 class="mono">How to submit</h6>
                <p>For more background please access the CLASS ACT instructions on <a href="https://sam.gov/workspace/contract/opp/10ab7985f1044f4e8149acdc2acab43d/view" target="_blank">SAM.GOV</a>.</p>
            </div>
        </div>

        <div class="pathways connect" :data-total="aois.length + bridge.length + caos.length">
                <div class="pathway">
                <h4>Connect with us</h4>
                <div class="pill mono">Anytime</div>
                <h6 class="mono" style="margin-top: 0;">Not seeing a pathway? no problem.</h6>
                <p>We want to hear from you. Are you a company in with innovative technology solutions in our focus areas and looking to connect with DIU?</p>
                <nuxt-link to="/work-with-us/company-interest" class="button" style="display: inline-block;">Connect with us</nuxt-link>
            </div>
        </div>
    </section>

    <section class="component open-sols">
        <div class="row">
            <h3>More information on working with us</h3>
            <p>If you would like to be notified when new solicitations are posted please <a href="/work-with-us/company-interest">fill out our interest form here.</a></p>
            <p>For more information on responding to a solicitation, see our <a href="/solution-brief-guidance" class="">Solution Brief best practices guide.</a></p>
            <p>Read the <a href="https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/DIU_CSO_HQ0845-20-S-C001.pdf" target="_blank">DIU CSO Guidance</a></p>
        </div>
    </section>
    
  </main>
</template>

<style scoped>

.pathways-container {
    display: grid;
}

.pathways {
    max-width: 84rem;
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
    column-gap: 40px;
    row-gap: 40px;
    border-bottom: solid 3px #ccc;
    padding-bottom: 20px;
}

.pathway {
    grid-column: span 2;
}

.pathways.connect {
    margin-top: 20px;
    padding-top: 20px;
    border-bottom: solid 3px #ccc;
    margin-bottom: 20px;
    padding-bottom: 40px;
}

.pathways.connect[data-total="0"] {
    grid-row: 1;
    margin-top: 0px;
    padding-top: 0px;
}

.pathways.connect .pathway {
    grid-column: span 3;   
}

.title {
    border-bottom: solid 1px #ccc;
}

.pill {
    background-color: var(--black);
    color: var(--white);
    padding: 10px 16px;
    font-size: 12px;
    margin-bottom: 24px;
    border-radius: 1000px;
    display: inline-block;
}

.opportunity {
    padding: 24px;
    background-color: var(--blue);
    display: block;
    color: var(--white);
    margin-bottom: 24px;
    position: relative;
    padding: 24px 52px 24px 24px;
}

.opportunity h6 {
    color: var(--white);
    margin-top: 0;
    margin-bottom: 12px;
}

.opportunity p {
    color: var(--white);
    margin-top: 0;
    margin-bottom: 0;

}

.opportunity p:last-child {
    color: var(--white);
    font-size: 14px;
}

@media (hover:hover) {
    .opportunity:hover::after {
        content: none;
    }  
}

.opportunity.closed {
    background-color: #ccc;
    color: var(--black);
}

.opportunity.closed p {
    color: var(--black);
}

.action-box {
    position: absolute;
    right: 0px;
    top: 0;
    bottom: 0;
    border-left: solid 1px rgba(255, 255, 255, 0.25);
    display: flex;
    flex-direction: column;
    width: 40px;
}

.arrow {
    border-bottom: solid 1px rgba(255, 255, 255, 0.25);
    flex: 1;
    align-items: center;
    display: flex;
    justify-content: center;
    color: var(--white);
}

.count {
    flex: 1;
    align-items: center;
    display: flex;
    justify-content: center;
    color: var(--white);
}

@media screen and (max-width:900px) {
    
    .pathway {
        grid-column: 1 / -1;
    }

    .pathway:nth-child(3n) {
        grid-column: 1 / -1;
    }

    .pathway:nth-child(1) {
        grid-row: 1;
    }

    .pathway:nth-child(4) {
        grid-row: 2;
    }

    .pathway:nth-child(7) {
        grid-row: 3;
    }

    .pathway:nth-child(2) {
        grid-row: 4;
    }

    .pathway:nth-child(5) {
        grid-row: 5;
    }

    .pathway:nth-child(8) {
        grid-row: 6;
    }


    .pathway:nth-child(3) {
        grid-row: 7;
    }

    .pathway:nth-child(6) {
        grid-row: 8;
    }

    .pathway:nth-child(9) {
        grid-row: 9;
    }
    

}

</style>

<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)
const pageMeta = computed(() => site.pageMeta.value)

const aois = computed(() => {
  const list = site.aois.value || []
  return list.filter((aoi) => aoi.u_project_type !== '2374a Prize Challenge' && aoi.u_project_type !== '4022 OT - CLASS ACT')
})
const caos = computed(() => {
  const list = site.aois.value || []
  return list.filter((aoi) => aoi.u_project_type === '2374a Prize Challenge')
})
const bridge = computed(() => {
  const list = site.aois.value || []
  return list.filter((aoi) => aoi.u_project_type === '4022 OT - CLASS ACT')
})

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

useSeoMeta({
  title: () => pageData.value?.fields?.metaTitle || pageMeta.value.title,
  description: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  ogTitle: () => pageData.value?.fields?.metaTitle || pageMeta.value.title,
  ogDescription: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  ogImage: () => pageMeta.value.shareImage,
  twitterDescription: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  twitterImage: () => pageMeta.value.shareImage
})
</script>
