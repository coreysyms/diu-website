export default defineNuxtRouteMiddleware((to) => {
  const site = useSiteData()
  const pages = Array.isArray(site.pages.value) ? site.pages.value : []
  const latest = Array.isArray(site.latest.value) ? site.latest.value : []
  const slug = to.path === '/' ? 'home' : to.path

  let isMatch = pages.filter((page) => page.fields?.slug === slug.replace(/\//, ''))

  if (isMatch.length === 0) {
    isMatch = latest.filter((latestPage) => latestPage.fields?.slug === slug.replace(/\/latest\//, ''))
  }

  if (isMatch.length === 0) {
    if (/^.*(latest|preview|team|submit-solution|submit-solution-test|portfolio|api|onboarding|range-handshake)/i.test(slug) === false) {
      throw createError({ statusCode: 404, message: 'Page Not Found' })
    }
  } else {
    site.page.value = isMatch[0]
  }
})
