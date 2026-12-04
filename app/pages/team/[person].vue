<template>
  <main class="team-detail">
      <!-- leaving header empty here -->
      <header class="blue"></header>
<div id="maincontent"></div>
      <section>
        <div class="row team-bio">
          <div v-if="person.fields.headshot" class="image">
            <BaseImage :imagePath="person.fields.headshot.fields.file.url" :imageTitle="person.fields.fullName"></BaseImage>

            <div class="service">
              <img v-if="person.fields.servicebranch" :src="'/images/seal' + person.fields.servicebranch.replace(' ','',) +'.png'" />
              <p v-if="person.fields.militaryRank">{{ person.fields.militaryRank }}<br />{{ person.fields.servicebranch }}</p>
            </div>
          </div>
          <h1>{{ person.fields.fullName }}</h1>
          <div class="details">
            <div v-if="person.fields.titleRank"><p>{{ person.fields.titleRank }}</p></div>
            <div v-if="person.fields.office" class="officeLocation"><p>{{ person.fields.office }}</p></div>
          </div>
          <BaseRichText v-if="person.fields.bio" classes="richtext" :content="person.fields.bio"></BaseRichText>
          <hr/>
          <p>For Press Inquiries Please <a :href="'mailto:media@diu.mil?subject=Press Inquiry ' + person.fields.fullName">Contact Us</a></p>
        </div>
      </section>
  </main>
</template>

<script setup>
const route = useRoute()
const site = useSiteData()
const pageMeta = computed(() => site.pageMeta.value)

const { data: person } = await useAsyncData(
  () => `team-person-${route.params.person}`,
  async () => {
    const getPerson = await $fetch('https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/diu-people.json')
    const res = getPerson.filter((entry) => Object.values(entry).some((fields) =>
      fields.slug === route.params.person
    ))
    return res[0]
  }
)

useSeoMeta({
  title: () => person.value?.fields?.fullName + ' | ' + pageMeta.value.title,
  description: () => pageMeta.value.description,
  ogTitle: () => person.value?.fields?.fullName + ' | ' + pageMeta.value.title,
  ogDescription: () => pageMeta.value.description,
  ogImage: () => pageMeta.value.shareImage,
  twitterDescription: () => pageMeta.value.description,
  twitterImage: () => pageMeta.value.shareImage
})

function formatTimeDate (date) {
  var fd = new Date(date)
  var monthArray = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
  return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}
</script>
