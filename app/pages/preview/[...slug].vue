<template>
  <main :class="pageData.fields.classes">
    <div class="previewMode"><span>PREVIEW</span></div>
    <template v-if="pageData.fields.header">
    <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
    </template>

    <template v-if="pageData.fields.sections">
    <BaseSection v-for="section in pageData.fields.sections" v-bind:key="section.sys.id" :fields="section.fields" :typename="section.sys.contentType.sys.id" :aois="aois" />
    </template>

  </main>
</template>

<script setup>
const route = useRoute()
const site = useSiteData()
const aois = computed(() => site.aois.value || [])

const { data: pageData } = await useAsyncData(
  () => 'preview-' + route.path,
  async () => {
    const res = await $fetch('/api/contentful/entries', {
      method: 'POST',
      body: {
        preview: true,
        query: {
          content_type: 'pages',
          include: 5,
          'fields.slug': route.path.replace(/\/preview\//, ''),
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

