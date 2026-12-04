<template>
  <main class="latest-feed">
    <template v-if="pageData.fields.header">
    <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
    </template>

    <section style="background-color: var(--black); margin-top: 0; padding-top: 0;">
        <div class="row">
            <div class="embed">
                <iframe src="https://www.youtube.com/embed/TYQo8P1emEk?si=1I_NN7sTkgWeaZ-Z" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </div>
    </section>

    <section>
       <!-- <div class="row filters">
            <nuxt-link :to="{ path: '/latest' }" class="button">All</nuxt-link>
            <nuxt-link :to="{ path: '/latest', query: { categoryType: 'memos' } }" class="button">Memos</nuxt-link>
            <nuxt-link :to="{ path: '/latest', query: { categoryType: 'event' } }" class="button">Events</nuxt-link>
            <nuxt-link :to="{ path: '/latest', query: { categoryType: 'video' } }" class="button">Videos</nuxt-link>
            <nuxt-link :to="{ path: '/latest', query: { categoryType: 'news', 'newsFilter': false } }" class="button">DIU Updates</nuxt-link>
            <nuxt-link :to="{ path: '/latest', query: { categoryType: 'news', 'newsFilter': true } }" class="button">DIU In The News</nuxt-link>
            <nuxt-link :to="{ path: '/latest', query: { categoryType: 'project spotlight' } }" class="button">Project Spotlights</nuxt-link>
        </div>-->

<div id="maincontent"></div>
        <div class="latest-items row">
            <div v-if="latestItems.length === 0" style="text-align:center; width:100%;"><p style="margin:auto;">Sorry, there are 0 items</p></div>
            <div v-for="item in latestItems[currentPage]" v-bind:key="item.sys.id" class="teaser latest">
            <!--<div v-for="item in latestItems" v-bind:key="item.sys.id" class="teaser latest">--->

                <a v-if="item.fields.externalLink && !item.fields.externalLink.match(/www.diu.mil/)" :href="item.fields.externalLink" target="_blank" rel="noreferrer">
                    <div v-if="item.fields.ctaImage" class="image">
                        <img
                        loading="lazy"
                        :onerror="'this.src = ' + '\'' + item.fields.ctaImage.fields.file.url + '\'' + ';'"
                        :src="item.fields.ctaImage.fields.file.url.replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')"
                        role="img" :aria-label="item.fields.ctaImage.fields.title" />
                    </div>                    
                    
                    
                    <div class="text">
                        <h6 class="eyebrow">{{ item.fields.category }} <template v-if="item.fields.category != 'event'">| {{ formatTimeDate(item.fields.publishDate) }}</template></h6>
                        <h6>{{ (item.fields.cta ? item.fields.cta : item.fields.title) }}</h6>
                        <p v-if="item.fields.source"> {{ item.fields.source.fields.companyName }}</p>
                    </div>
                </a>

                <nuxt-link v-else-if="item.fields.externalLink && item.fields.externalLink.match(/www.diu.mil/)" :to="item.fields.externalLink.replace('https://www.diu.mil', '')">
                    <div v-if="item.fields.ctaImage" class="image">
                        <img
                        loading="lazy"
                        :onerror="'this.src = ' + '\'' + item.fields.ctaImage.fields.file.url + '\'' + ';'"
                        :src="item.fields.ctaImage.fields.file.url.replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')"
                        role="img" :aria-label="item.fields.ctaImage.fields.title" />
                    </div>
                    
                    <div class="text">
                        <h6 class="eyebrow">{{ item.fields.category }} <template v-if="item.fields.category != 'event'">| {{ formatTimeDate(item.fields.publishDate) }}</template></h6>
                        <h6>{{ (item.fields.cta ? item.fields.cta : item.fields.title) }}</h6>
                    </div>
                </nuxt-link>
  
                <nuxt-link v-else :to="('/latest/' + item.fields.slug)">
                    <div v-if="item.fields.ctaImage" class="image">
                        <img
                        loading="lazy"
                        :onerror="'this.src = ' + '\'' + item.fields.ctaImage.fields.file.url + '\'' + ';'"
                        :src="item.fields.ctaImage.fields.file.url.replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')"
                        role="img" :aria-label="item.fields.ctaImage.fields.title" />
                    </div>                    
                    
                    <div class="text">
                        <h6 class="eyebrow">{{ item.fields.category }} <template v-if="item.fields.category != 'event'">| {{ formatTimeDate(item.fields.publishDate) }}</template></h6>
                        <h6>{{ (item.fields.cta ? item.fields.cta : item.fields.title) }}</h6>
                    </div>
                </nuxt-link>

            </div>
        </div>
    </section>

    <section>
        <div v-if="totalPages >= 2" class="pagination row">
            <nuxt-link v-for="pageNum in totalPages" v-bind:key="pageNum" :to="{ path: '/latest', query: { page: pageNum } }" class="button">{{ pageNum }}</nuxt-link>
        </div>

        <div v-if="totalPages >= 2" class="pagination mobile row">
            page 
            <select v-model="currentPage" onchange="javascript:document.location.href = '/latest?page=' + this.options[this.selectedIndex].value;">
                <option v-for="pageNum in totalPages" v-bind:key="pageNum" :value="pageNum">{{ pageNum }}</option>
            </select>
            <em>of </em> {{ totalPages }}
        </div>
    </section>

    <template v-if="pageData.fields.sections">
    <BaseSection v-for="section in pageData.fields.sections" v-bind:key="section.sys.id" :fields="section.fields" :typename="section.sys.contentType.sys.id" :aois="aois" />
    </template>

  </main>
</template>

<script setup>
const route = useRoute()
const site = useSiteData()
const pageData = computed(() => site.page.value)
const aois = computed(() => site.aois.value || [])

usePageSeo()

function buildLatestFeed (query) {
  const getLatest = site.latest.value || []
  const currentPage = query.page || 1
  const categoryType = 'memos'
  const newsFilter = query.newsFilter || null
  let res = getLatest.filter((post) => Object.values(post).some((fields) =>
    new Date(fields.publishDate) > new Date('2024-01-01T00:00-04:00')
    && (categoryType !== null ? fields.category === categoryType : fields.category !== '')
    && (newsFilter === 'true' ? fields.hasOwnProperty('externalLink') === true : fields.category !== '')
    && (newsFilter === 'false' ? fields.hasOwnProperty('externalLink') === false : fields.category !== '')
  ))

  const totalPages = Math.ceil(Math.ceil(res.length, 24) / 24)
  const initalPages = Math.ceil(res.length / 24)
  const latestItems = {}

  for (let i = 1; i <= initalPages; i++) {
    latestItems[i] = res.splice(0, 24)
  }

  return {
    latestItems,
    totalPages,
    currentPage
  }
}

const { data: feedState } = await useAsyncData(
  () => `latest-index-${route.query.page || 1}-${route.query.newsFilter || ''}`,
  () => buildLatestFeed(route.query),
  { watch: [() => route.query.page, () => route.query.newsFilter] }
)

const latestItems = computed(() => feedState.value?.latestItems ?? {})
const totalPages = computed(() => feedState.value?.totalPages ?? 0)
const currentPage = computed(() => feedState.value?.currentPage ?? 1)

function formatTimeDate (date) {
  var fd = new Date(date)
  var monthArray = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
  return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}
</script>
