<template>
    <main :class="pageData.fields.classes">
      <template v-if="pageData.fields.header">
      <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
      </template>
  
      <template v-if="pageData.fields.sections">
      <BaseSection v-for="section in pageData.fields.sections" v-bind:key="section.sys.id" :fields="section.fields" :typename="section.sys.contentType.sys.id" :aois="aois" />
      </template>
  
    </main>
  </template>
  
<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)
const pageMeta = computed(() => site.pageMeta.value)
const aois = computed(() => site.aois.value || [])

const shareImage = computed(() => {
  const fields = pageData.value?.fields
  if (fields && Object.prototype.hasOwnProperty.call(fields, 'metaSocialShareImage') && fields.metaSocialShareImage?.fields?.file?.url) {
    return fields.metaSocialShareImage.fields.file.url
  }
  return pageMeta.value.shareImage
})

useSeoMeta({
  title: () => pageData.value?.fields?.metaTitle || pageMeta.value.title,
  description: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  ogTitle: () => pageData.value?.fields?.metaTitle || pageMeta.value.title,
  ogDescription: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  ogImage: () => shareImage.value,
  twitterDescription: () => pageData.value?.fields?.metaDescription || pageMeta.value.description,
  twitterImage: () => shareImage.value
})

const referrer = ref('hwllo')

onMounted(() => {
  referrer.value = document.referrer
  console.log(document.referrer)

  nextTick(() => {
    setTimeout(function () {
      const title = document.getElementsByTagName('h1')[0]
      const urlParams = new URLSearchParams(window.location.search)

      if (urlParams.has('submission-id')) title.innerHTML = title.innerHTML + '<br/><a href="/submission-status?submission-id=' + urlParams.get('submission-id') + '" style="font-size: 1.25rem; background-color: var(--hoverblue); color:#ffffff; padding: 1rem;">&#10003; Confirmation Code &nbsp;&nbsp;' + urlParams.get('submission-id') + '</a>'
    }, 250)
  })
})
</script>
  