<template>
    <sectionDefault v-if="typename === 'section'" :fields="fields" />
    <componentAccordion v-else-if="typename === 'accordion'" :fields="fields" />
    <componentLatest v-else-if="typename === 'component' && fields.type === 'Latest'" :fields="fields" />
    <componentLogoScroller v-else-if="typename === 'component' && fields.type === 'LogoScroller'" :fields="fields" />
    <componentQuote v-else-if="typename === 'component' && fields.type === 'Quote'" :fields="fields" />
    <componentLeadershipTeam v-else-if="typename === 'component' && fields.type === 'LeadershipTeam'" :fields="fields" />
    <componentOurTeam v-else-if="typename === 'component' && fields.type === 'OurTeam'" :fields="fields" />
    <componentFamilyOrgs v-else-if="typename === 'component' && fields.type === 'FamilyOrgs'" :fields="fields" />
    <componentFocusAreas v-else-if="typename === 'component' && fields.type === 'FocusAreas'" :fields="fields" />
    <componentOpenSolicitations v-else-if="typename === 'component' && fields.type === 'OpenSolicitations'" :fields="fields" />
    <componentOpenChallenges v-else-if="typename === 'component' && fields.type === 'OpenChallenges'" :fields="fields" />
    <componentDoDChallenge v-else-if="typename === 'component' && fields.type === 'DoDSubmitChallenge'" :fields="fields" />
    <componentContactUsForm v-else-if="typename === 'component' && fields.type === 'ContactUsForm'" :fields="fields" />
    <componentCapstoneForm v-else-if="typename === 'component' && fields.type === 'CapstoneForm'" :fields="fields" />
    <componentSignUpNewsletterForm v-else-if="typename === 'component' && fields.type === 'SignUpNewsletterForm'" :fields="fields" />
    <componentSignUpOnRampMVP v-else-if="typename === 'component' && fields.type === 'componentSignUpOnRampMVP'" :fields="fields" />
    <componentIntakeForm v-else-if="typename === 'component' && fields.type === 'IntakeForm'" :fields="fields" />
    <componentIntakeFormBlueManufacturing v-else-if="typename === 'component' && fields.type === 'IntakeFormBlueManufacturing'" :fields="fields" />
    <componentHubsEmailWall v-else-if="typename === 'component' && fields.type === 'HubsEmailWall'" :fields="fields" />
    <aoiCtaComChallenge v-else-if="typename === 'aoiCta' && fields.type === 'ComChallenge' && Array.isArray(aois) && aois.length >= 1" :fields="fields" :aois="aois" />
    <aoiCtaDoDSubmission v-else-if="typename === 'aoiCta' && fields.type === 'DoDSubmission'" :fields="fields" />
</template>

<script setup>
defineProps(['typename', 'fields', 'aois'])

const sectionDefault = defineAsyncComponent(() => import('~/components/sectionDefault.vue'))
const componentLatest = defineAsyncComponent(() => import('~/components/componentLatest.vue'))
const componentLogoScroller = defineAsyncComponent(() => import('~/components/componentLogoScroller.vue'))
const componentQuote = defineAsyncComponent(() => import('~/components/componentQuote.vue'))
const componentLeadershipTeam = defineAsyncComponent(() => import('~/components/componentLeadershipTeam.vue'))
const componentOurTeam = defineAsyncComponent(() => import('~/components/componentOurTeam.vue'))
const componentFamilyOrgs = defineAsyncComponent(() => import('~/components/componentFamilyOrgs.vue'))
const componentFocusAreas = defineAsyncComponent(() => import('~/components/componentFocusAreas.vue'))
const componentOpenSolicitations = defineAsyncComponent(() => import('~/components/componentOpenSolicitations.vue'))
const componentOpenChallenges = defineAsyncComponent(() => import('~/components/componentOpenChallenges.vue'))
const componentDoDChallenge = defineAsyncComponent(() => import('~/components/componentDoDChallenge.vue'))
const componentContactUsForm = defineAsyncComponent(() => import('~/components/componentContactUsForm.vue'))
const componentCapstoneForm = defineAsyncComponent(() => import('~/components/componentCapstoneForm.vue'))
const componentSignUpNewsletterForm = defineAsyncComponent(() => import('~/components/componentSignUpNewsletterForm.vue'))
const componentSignUpOnRampMVP = defineAsyncComponent(() => import('~/components/componentSignUpOnRampMVP.vue'))
const componentAccordion = defineAsyncComponent(() => import('~/components/componentAccordion.vue'))
const componentIntakeForm = defineAsyncComponent(() => import('~/components/componentIntakeForm.vue'))
const componentIntakeFormBlueManufacturing = defineAsyncComponent(() => import('~/components/componentIntakeFormBlueManufacturing.vue'))
const componentHubsEmailWall = defineAsyncComponent(() => import('~/components/componentHubsEmailWall.vue'))
const aoiCtaComChallenge = defineAsyncComponent(() => import('~/components/aoiCtaComChallenge.vue'))
const aoiCtaDoDSubmission = defineAsyncComponent(() => import('~/components/aoiCtaDoDSubmission.vue'))
</script>
