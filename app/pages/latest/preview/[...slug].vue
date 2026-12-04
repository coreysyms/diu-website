<template>
  <main :class="'latest ' + pageData.fields.category">
    <div class="previewMode"><span>PREVIEW</span></div>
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

    <article>
        <BaseRichText v-if="pageData.fields.body" classes="richtext" :content="pageData.fields.body"></BaseRichText>
    </article>
   
  </main>
</template>

<script setup>
const route = useRoute()

const { data: pageData } = await useAsyncData(
  () => 'latest-preview-' + route.path,
  async () => {
    const res = await $fetch('/api/contentful/entries', {
      method: 'POST',
      body: {
        preview: true,
        query: {
          content_type: 'latest',
          include: 5,
          'fields.slug': route.path.replace(/\/latest\/preview\//, ''),
          limit: 1
        }
      }
    })
    if (!res.items || res.items.length !== 1) {
      throw createError({ statusCode: 404, message: 'Connection OK: But Page Not Found' })
    }
    return res.items[0]
  }
)

useHead({
  title: 'PREVIEW',
  meta: [
    { name: 'description', content: 'PREVIEW' },
    { property: 'og:title', content: 'PREVIEW' },
    { property: 'og:description', content: 'PREVIEW' },
    { property: 'og:image', content: 'PREVIEW' },
    { name: 'twitter:description', content: 'PREVIEW' },
    { name: 'twitter:image', content: 'PREVIEW' }
  ]
})

function formatTimeDate (date) {
  var fd = new Date(date)
  var monthArray = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}
</script>
