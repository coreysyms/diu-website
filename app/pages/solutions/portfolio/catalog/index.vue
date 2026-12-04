<template>
  <main class="product-catalogue">

    <template v-if="pageData.fields.header">
    <BaseHeader :fields="catalogHeader" v-bind:key="pageData.fields.header.sys.id" />
    </template>
<div id="maincontent"></div>
    <template v-if="pageData.fields.sections">
    <BaseSection v-for="section in pageData.fields.sections" v-bind:key="section.sys.id" :fields="section.fields" :typename="section.sys.contentType.sys.id" :aois="aois" />
    </template>
    
    <section class="product-catalogue-table">
      <!--<div class="row">
        <form method="GET" action="/solutions/portfolio/catalog">
          <label for="q">Search: </label>
          <input type="text" minlength="2" id="q" name="q" placeholder="min 3 characters">
          <input type="submit" class="button">
        </form>
      </div>
      -->

      <div class="row">
        <div class="table" data-columns="4">
          <div class="table-header"><h6>Project</h6></div>
          <div class="table-header sorter"><h6 @click="latestItems.sort(sortByProperty('portfolio'))">DIU Focus Area</h6></div>
          <div class="table-header sorter"><h6 @click="latestItems.sort(sortByProperty('vendorName'))">Company Partner</h6></div>
          <div class="table-header sorter"><h6 @click="latestItems.sort(sortByProperty('yearReferenced'))">Year Completed</h6></div>
          <!--<div class="table-header"><h6>Key Terms</h6></div>-->
        </div>
        
        <div v-if="latestItems == 0" style="margin-left:1rem;">No items</div> 
        <div class="table" data-columns="4" v-for="item in latestItems" v-bind:key="item.uuid">
            <div class="table-cell"><nuxt-link :to="'/solutions/portfolio/catalog/' + item.uuid">{{ item.projectName || '-' }}</nuxt-link></div>
            <div class="table-cell"><nuxt-link :to="'/solutions/portfolio/catalog/' + item.uuid">{{ item.portfolio || '-' }}</nuxt-link></div>
            <div class="table-cell"><nuxt-link :to="'/solutions/portfolio/catalog/' + item.uuid">{{ item.vendorName || '-' }}</nuxt-link></div>
            <div class="table-cell"><nuxt-link :to="'/solutions/portfolio/catalog/' + item.uuid">{{ item.yearReferenced || '-' }}</nuxt-link></div>
            <!--<div class="table-cell">
              <nuxt-link :to="'/solutions/portfolio/catalog/' + item.uuid" v-html="item.key_terms" v-if="item.key_terms !== null"></nuxt-link>
              <nuxt-link :to="'/solutions/portfolio/catalog/' + item.uuid" v-else>-</nuxt-link>
            </div>-->
        </div>
      </div>
    </section>

    <!--
     <section>
        <div v-if="totalPages >= 2" class="pagination row">
            <nuxt-link v-for="pageNum in totalPages" v-bind:key="pageNum" :to="{ path: '/solutions/portfolio/catalog', query: { page: pageNum, q:searchterm } }" class="button">{{ pageNum }}</nuxt-link>
        </div>

        <div v-if="totalPages >= 2" class="pagination mobile row">
            page 
            <select v-model="currentPage" onchange="javascript:document.location.href = '/solutions/portfolio/catalog?page=' + this.options[this.selectedIndex].value;">
                <option v-for="pageNum in totalPages" v-bind:key="pageNum" :value="pageNum">{{ pageNum }}</option>
            </select>
            <em>of </em> {{ totalPages }}
        </div>
    </section>
    -->

    <section></section>

    
  </main>
</template>

<script setup>
const route = useRoute()
const site = useSiteData()
const pageData = computed(() => site.page.value)
const aois = computed(() => site.aois.value || [])

usePageSeo()

const desc = ref(true)

const { data: catalogData } = await useAsyncData(
  () => `catalog-index-${route.query.page || 1}-${route.query.q || ''}`,
  async () => {
    const page = (route.query.page - 1) * 32 || 0
    const currentPage = route.query.page || 1
    const search = route.query.q || ''

    const res = await $fetch('https://5gyku0bs5b.execute-api.us-gov-west-1.amazonaws.com/default', {
      query: {
        limit: 300,
        offset: page,
        q: encodeURI(search)
      }
    })

    if (res.statusCode != '200') {
      throw createError({ statusCode: 500, message: 'Connection Failed: Please refresh' })
    }

    const catalog = res.body.result.catalog

    const getYear = (str) => {
      if (!str || str === '-') return 0
      const match = str.match(/\d{4}/)
      return match ? parseInt(match[0]) : 0
    }

    catalog.sort((a, b) => getYear(b.yearReferenced) - getYear(a.yearReferenced))

    return {
      totalPages: Math.ceil(res.body.result.totalRecords / 32),
      latestItems: catalog,
      currentPage,
      searchterm: search
    }
  },
  { watch: [() => route.query.page, () => route.query.q] }
)

const latestItems = computed(() => catalogData.value?.latestItems ?? [])
const totalPages = computed(() => catalogData.value?.totalPages ?? 0)
const currentPage = computed(() => catalogData.value?.currentPage ?? 1)
const searchterm = computed(() => catalogData.value?.searchterm ?? '')

const catalogHeader = computed(() => {
  const fields = pageData.value?.fields?.header?.fields
  if (!fields || !fields.image || !fields.image.fields) return fields
  return {
    ...fields,
    image: {
      ...fields.image,
      fields: {
        ...fields.image.fields,
        title: 'Illustration of a computer surrounded by icons for a drone, sensors, artificial intelligence, energy, satellites, biotechnology, and cybersecurity'
      }
    }
  }
})

function formatTimeDate (date) {
  var fd = new Date(date)
  var monthArray = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
  return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}

function sortByProperty (property) {
  if (desc.value === true) {
    desc.value = !desc.value
    return function (a, b) {
      if (a[property] > b[property]) {
        return 1
      } else if (a[property] < b[property]) {
        return -1
      }
      return 0
    }
  } else {
    desc.value = !desc.value
    return function (a, b) {
      if (a[property] < b[property]) {
        return 1
      } else if (a[property] > b[property]) {
        return -1
      }
      return 0
    }
  }
}
</script>
