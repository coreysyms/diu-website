<template>
    <section class="aoiCta doDSubmission blue">
      <div class="row">
        <h3>{{ fields.title }}</h3>
        <div class="text">
            <p v-if="fields.message">{{ fields.message }}</p>
            <form>
              <input type="text" name="fullname" placeholder="Full Name" />
              <input type="email" name="email" placeholder="Email Address" />
            </form>
            <p class="target"><nuxt-link :to="'/'+ fields.target.fields.slug" class="button white">{{ fields.actionText }}</nuxt-link></p>
        </div>
      </div>
    </section>
</template>

<script setup>
defineProps(['fields'])
</script>