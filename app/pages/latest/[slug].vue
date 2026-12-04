<template>
  <main :class="'latest ' + pageData.fields.category">
    <template v-if="pageData.fields.header">
        <header :class="(pageData.fields.header.fields.image || pageData.fields.embed ? 'blue has-image half' : 'blue half')" v-bind:key="pageData.fields.header.sys.id">
            <div class="row">
              <h6 class="eyebrow">{{ pageData.fields.category }} <template v-if="pageData.fields.category !== 'event'">| {{ formatTimeDate(pageData.fields.publishDate) }}</template></h6>
              <h1>{{ (pageData.fields.header.fields.title ? pageData.fields.header.fields.title : pageData.fields.title) }}</h1>
              <h6 class="eyebrow" v-if="pageData.fields.header.eyebrowHeading">{{ pageData.fields.header.eyebrowHeading }}</h6>

              <div class="image-container" v-if="pageData.fields.header.fields.image || pageData.fields.embed" :class="(pageData.fields.embed ? 'embed' : '')">
                  <div class="embed" v-if="pageData.fields.embed" v-html="pageData.fields.embed.fields.embed"></div>
                  <!--<BaseImage v-else :imagePath="pageData.fields.header.fields.image.fields.file.url" :imageTitle="pageData.fields.header.fields.image.fields.title"></BaseImage>-->
                  <img v-else :onerror="'this.src = ' + '\'' + pageData.fields.header.fields.image.fields.file.url + '\'' + ';'" :src="pageData.fields.header.fields.image.fields.file.url.replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')" :alt="pageData.fields.header.fields.image.fields.title" />
                  <div v-if="pageData.fields.header.fields.image && pageData.fields.header.fields.image.fields.description" class="caption">{{ pageData.fields.header.fields.image.fields.description }}</div>
              </div>

              <BaseRichText v-if="pageData.fields.header.fields.leadText" classes="richtext lead" :content="pageData.fields.header.fields.leadText"></BaseRichText>
            </div>
        </header>
    </template>

    <template v-else>
        <header :class="(pageData.fields.embed ? 'blue half has-image' : 'blue half')">
            <div class="row">
              <h6 class="eyebrow">{{ pageData.fields.category }} <template v-if="pageData.fields.category !== 'event'">| {{ formatTimeDate(pageData.fields.publishDate) }}</template></h6>
              <h1>{{ pageData.fields.metaTitle || 'Alert - Please add a Meta Title' }}</h1>

              <div class="image-container embed" v-if="pageData.fields.embed">
                  <div class="embed" v-html="pageData.fields.embed.fields.embed"></div>
              </div>

            </div>
        </header>
    </template>
<div id="maincontent"></div>
    <article>
        <BaseRichText v-if="pageData.fields.body" classes="richtext" :content="pageData.fields.body"></BaseRichText>
    </article>
  </main>
</template>

<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)
const pageMeta = computed(() => site.pageMeta.value)

function formatTimeDate (date) {
  const fd = new Date(date)
  const monthArray = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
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

useHead({
  link: [
    { rel: 'preload', href: () => pageMeta.value.shareImage, as: 'image', fetchpriority: 'high' }
  ]
})
</script>