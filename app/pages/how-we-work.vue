<template>
  <main>
    <header class="header-container">
      <div class="header-row">
        <div class="header-title-container">
          <img src="@/assets/titles/How_We_Work_title.svg" width="100%" />
          <div class="header-image-holder">
            <img src="@/assets/titles/hww.gif" />
          </div>
        </div>

        <div class="header-text">
          <h3>We are &mdash; the Department of War Innovation Unit.</h3>
          <p class="lead">We bring commercial technology to the warfighters, helping strengthen the national security innovation base at home and with our allies abroad.</p>
        </div>
      </div>
    </header>

    <section class="black collapse">
      <div class="row lead-row side-by-side">
        <h2 class="white">One Mission. Many Pathways. Shared Innovation.</h2>
        <p class="white">When you work with us, you're part of a mission that turns your ideas, talent and products into real-world solutions that make a difference. We are strategically embedded in key technology ecosystems across the country, to harness the best commercial solutions — your solutions.</p>
      </div>
    </section>

  </main>
</template>

<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)
const pageMeta = computed(() => site.pageMeta.value)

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

<style scoped>
  .header-container {
    min-height: calc(100vh - 10rem);
  }

  .header-row {
    margin: 2rem auto auto auto;
    max-width: 82rem;
  }

  .header-title-container {
    position: relative;
  }

  .header-image-holder {
    position: absolute;
    left: 50%;
    top: 50%;
    width: clamp(50px, 10vw, 150px);
    height: clamp(50px, 12vw, 150px);
    transform: translateX(-50%) translateY(-50%) skew(-45deg);
    overflow: hidden;

    background-color: red;
  }

  .header-image-holder img {
    width: clamp(100px, 24vw, 300px);
    height: clamp(100px, 24vw, 300px);
    max-width: none;
    transform: skew(45deg) translateY(-25%);
  }

  .header-text {
    display: flex;
    width: 50%;
    flex-wrap: wrap;
  }

  .header-text h3 {
    flex:1;
    font-size: 25px;
    color:var(--black);
    margin-top: 0;
    line-height: 30px;
  }

  .header-text p {
    flex:1;
    font-size: 21px;
    margin-top: 0;
    color:var(--black);
    line-height: 28px;
  }

  @media screen and (max-width: 1184px) {
    .header-row { 
      padding: 0 1rem;
    }
  }

  @media screen and (max-width: 800px) {
    .header-container {
      min-height: 0;
    }

    .header-text { 
      width: 100%;
      margin-top: 2rem;
    }

     .header-text h3 {
      font-size: 21px;
    }

    .header-text p {
      font-size: 17px;
    }
  }

  .collapse {
    margin: 0;
  }

  section.black {
    background-color: var(--black);
  }

  h2.white { color:white; }
  p.white { color:white; }

  .lead-row {
    display: flex;
    flex-wrap: wrap;
  }

  .side-by-side * {
    flex:1;
    margin-top: 0;
  }

</style>