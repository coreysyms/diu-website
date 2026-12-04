<template>
    <nav role="navigation">
        <div id="menu" @click='toggleMobileMenu()' :class="{ 'open' : showMenu }">&#9776;</div>
        <ul>
            <div class="logo"><nuxt-link to="/" tabindex="2"><img src="/images/logo-new.png" alt="DIU Logo" /></nuxt-link></div>
            <li v-for="navitem in nav" v-bind:key="navitem.sys.id" @click='toggleMobileMenu()' :class="navitem.sys.contentType.sys.id === 'navigationMenu' ? 'dropdown' : ''">
                <nuxt-link v-if="navitem.sys.contentType.sys.id === 'navigationMenu' && navitem.fields.menuLink" :to="'/' +navitem.fields.menuLink.fields.slug" aria-haspopup="true">{{ navitem.fields.menuLabel }}</nuxt-link>
                <div v-else-if="navitem.sys.contentType.sys.id === 'navigationMenu' && !navitem.fields.menuLink" aria-haspopup="true" tabindex="0" class="dropdown">{{ navitem.fields.menuLabel }}</div>
                <nuxt-link v-else :to="'/' +navitem.fields.slug">{{ navitem.fields.title }}</nuxt-link>

                <!-- child menu -->
                <ul v-if="navitem.sys.contentType.sys.id === 'navigationMenu'" aria-label="submenu" class="submenu">
                    <li v-for="childnavitem in navitem.fields.pages" v-bind:key="childnavitem.sys.id">
                        <a v-if="childnavitem.fields.ctaExternalLink" :href="childnavitem.fields.ctaExternalLink" target="_blank">{{ childnavitem.fields.title }}</a>
                        <nuxt-link v-else :to="'/' +childnavitem.fields.slug">{{ childnavitem.fields.title }}</nuxt-link>
                    </li>
                </ul>
            </li>
            <li class="aoi-nav-button" :data-aoi-count="aois.length" @click='toggleMobileMenu()'>
                <nuxt-link to="/work-with-us/open-solicitations">
                    {{ aois.length }} Open Pathway<span class="aoi-s">s</span>
                </nuxt-link>
            </li>
        </ul>

        <nuxt-link to="/work-with-us/open-solicitations" class="button button-mobile-nav">
            {{ aois.length }} Open Pathway<span class="aoi-s">s</span>
        </nuxt-link>
    </nav>
</template>

<script setup>
const site = useSiteData()
const nav = computed(() => site.headerNav.value)
const aois = computed(() => site.aois.value || [])
const showMenu = ref(false)

function toggleMobileMenu () {
  showMenu.value = !showMenu.value
}
</script>

<style>
.button-mobile-nav {
    position: absolute;
    right: 60px;
    top: 12px;
    margin-bottom: auto;
    font-size: 12px;
    padding: 0.7rem 1rem;
    display: none;
}

@media screen and (max-width: 1315px) {
    .button-mobile-nav {
        display: inline;
    }
}
</style>
