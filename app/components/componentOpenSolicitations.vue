<template>
    <section class="component open-sols">
      <div class="row">
        <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
        <div class="aois">
            <div v-if="aois.length === 0">
                <h4>Sorry, there are no open solicitations currently.</h4>
                <p>If you would like to be notified when new solicitations are posted please <nuxt-link to="/work-with-us/company-interest">fill out our interest form here.</nuxt-link></p>
                <p>For more information on responding to a solicitation, see our <nuxt-link to="/solution-brief-guidance">Solution Brief best practices guide.</nuxt-link></p>
                <p>Read the <a href="https://s3.us-gov-west-1.amazonaws.compublicdocs.diu.mil/DIU_CSO_HQ0845-20-S-C001.pdf" target="_blank">DIU CSO Guidance</a></p>
            </div>
            <div v-for="item in aois" v-bind:key="item.sys_id" :id="'aoi-'+item.sys_id" class="aoi">
                <div class="title">
                    <h4>{{ item.u_aoi_title }}</h4>
                    <hr/>
                     <div class="closing-date">
                        <h6>Responses Due By</h6>
                        <p v-if="item.number === 'PROJ00586'">2025-04-28 12:00:00 PM US/PDT</p>
                        <p v-else>{{ item.u_aoi_close_date_string }}</p>
                    </div>
                </div>
                <div class="description">
                    <div class="interest">
                        <div v-html="item.u_area_of_interest"></div>
                        <div v-if="item.u_solicitation_faqs" class="faq" style="margin-top:4rem;">
                            <h4>FAQs</h4>
                            <div v-html="item.u_solicitation_faqs"></div>
                        </div>
                        
                        <div v-if="item.u_eligibility_requirements" class="faq" style="margin-top:4rem;">
                            <h4>Eligibility Requirements</h4>
                            <div v-html="item.u_eligibility_requirements"></div>
                        </div>
                    </div>

                    <div class="readmore" @click='toggleMore(item.sys_id)'>
                        <p><small></small></p>
                    </div>

                    <div class="action">
                        <nuxt-link :to="'/work-with-us/submit-solution/' + item.number" class="button">Submit Your Solution</nuxt-link>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
</template>

<script setup>
defineProps(['fields'])

const site = useSiteData()
const aois = computed(() => (site.aois.value || []).filter((aoi) => aoi.u_project_type !== '2374a Prize Challenge'))

function formatTimeDate(date) {
    var fd = new Date(date)
    var monthArray = ["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"]
    return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}

function toggleMore(aoiItem) {
    document.getElementById('aoi-'+aoiItem).classList.toggle('open')
}
</script>