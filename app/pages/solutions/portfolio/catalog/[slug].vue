<template>
  <main class="latest product-catalogue">
    <header clasee="blue half">
        <div class="row">
            <h6 class="eyebrow">Solutions - Portfolio - Product Catalog</h6>
            <h1>{{ pageData.vendorName }} &mdash;<br/>{{ pageData.projectName }}</h1>
        </div>
    </header>
<div id="maincontent"></div>
    <article>
        <h3>The Problem This Solution Solves</h3>
        <div class="richtext" v-html="pageData.problemArea">
            
        </div>

        <h3>The Solution</h3>
        <div class="richtext" v-html="pageData.solution">
            
        </div>

    </article>

    <aside>
        <h6 v-if="pageData.yearReferenced">Year Completed</h6>
        <p v-if="pageData.yearReferenced">{{ pageData.yearReferenced }}</p>
        
        <h6 v-if="pageData.portfolio">DIU Focus Area</h6>
        <p v-if="pageData.portfolio">{{ pageData.portfolio }}</p>
        
        <h6 v-if="pageData.dodPartners">DoD Partner</h6>
        <p v-if="pageData.dodPartners">{{ pageData.dodPartners }}</p>

        <div class="solution-interest blue">
          <p>Interested in learning more about this solution?</p>
          <p>
            <a :href="`/contact-DIU?interest=${(pageData.uuid)}`" class="button white product-cat-contact-button">Connect With Us</a>
          </p>
        </div>
    </aside>

    <section class="product-catalogue-cta">
      <div class="row">
        <h3>{{ pageData.vendorName }} is one of the many companies we have contracted with in a variety of focus areas.</h3>
        <div class="text">
            <p><nuxt-link :to="'/solutions/portfolio/catalog'" class="button">View Our Product Catalog</nuxt-link></p>
        </div>
      </div>
    </section>
<!--
    <template v-if="catalogueIndex.fields.sections">
    <BaseSection v-for="section in catalogueIndex.fields.sections" v-bind:key="section.sys.id" :fields="section.fields" :typename="section.sys.contentType.sys.id" :aois="aois" />
    </template>
-->
  </main>
</template>

<script setup>
const route = useRoute()
const site = useSiteData()
const pageMeta = computed(() => site.pageMeta.value)
const aois = computed(() => site.aois.value || [])

const { data: pageData } = await useAsyncData(
  () => `catalog-slug-${route.params.slug}`,
  async () => {
    const res = await $fetch('https://2vy666ugmj.execute-api.us-gov-west-1.amazonaws.com/default/', {
      query: { uuid: route.params.slug }
    })
    if (res.body.result.length === 1) {
      return res.body.result[0]
    }
    throw createError({ statusCode: 404, message: 'Connection OK: But Page Not Found' })
  }
)

useSeoMeta({
  title: () => 'DIU Product Catalog - ' + pageData.value?.projectName,
  description: "We've contracted with companies in a variety of areas - from autonomy and AI to human systems, cyber and space.",
  ogTitle: () => 'DIU Product Catalog - ' + pageData.value?.projectName,
  ogDescription: "We've contracted with companies in a variety of areas - from autonomy and AI to human systems, cyber and space.",
  ogImage: () => pageMeta.value.shareImage,
  twitterDescription: "We've contracted with companies in a variety of areas - from autonomy and AI to human systems, cyber and space.",
  twitterImage: () => pageMeta.value.shareImage
})

function formatTimeDate (date) {
  var fd = new Date(date)
  var monthArray = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}
</script>