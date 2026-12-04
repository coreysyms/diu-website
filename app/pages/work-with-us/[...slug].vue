<template>
  <main :class="pageData.fields.classes">
    <template v-if="pageData.fields.header">
    <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
    </template>

    <template v-if="pageData.fields.sections">
    <BaseSection v-for="section in pageData.fields.sections" v-bind:key="section?.sys?.id" :fields="section.fields" :typename="section?.sys?.contentType?.sys?.id" :aois="aois" />
    </template>

  </main>
</template>

<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)
const pageMeta = computed(() => site.pageMeta.value)
const aois = computed(() => site.aois.value || [])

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