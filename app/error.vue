<template>
  <main class="error">
    <section>
      <div class="row">
        <h6 v-if="error.statusCode">{{ error.statusCode }}</h6>
        <h1 v-if="error.statusCode && error.statusCode === 404 && !error.message">Page Not Found</h1>
        <h1 v-else-if="error.message">{{ error.message }}</h1>
        <h1 v-else>Oh No, An Error Occurred</h1>
        <hr/>
        <p class="lead">
          <nuxt-link to="/work-with-us/open-solicitations" v-if="aois.length >= 1">View Current Open Solications ({{ aois.length }})</nuxt-link>
          <br v-if="aois.length >= 1" />
          <nuxt-link to="/">Go to our homepage</nuxt-link>
        </p>
        <p v-if="error.statusCode"><small>{{ error.statusCode }}</small></p>
      </div>
    </section>
  </main>
</template>

<script setup>
const props = defineProps({
  error: { type: Object, required: true }
})

const site = useSiteData()
const aois = computed(() => site.aois.value || [])
const error = computed(() => props.error)
</script>
