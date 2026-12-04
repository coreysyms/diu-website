export function useSiteData () {
  const pageMeta = useState('pageMeta', () => ({
    description: 'The Department\'s innovation pointman — Our mission is to convert entrepreneurial products into tangible combat power.',
    title: 'DIU',
    shareImage: 'https://diu.mil/images/default-share.png'
  }))
  const headerNav = useState('headerNav', () => null)
  const footerNav = useState('footerNav', () => null)
  const pages = useState('pages', () => null)
  const page = useState('page', () => null)
  const latest = useState('latest', () => null)
  const aois = useState('aois', () => [])

  function search (id) {
    return (aois.value || []).filter(aoi => aoi.number === id)
  }

  function searchbysys (id) {
    return (aois.value || []).filter(aoi => aoi.sys_id === id)
  }

  return { pageMeta, headerNav, footerNav, pages, page, latest, aois, search, searchbysys }
}

export function usePageSeo () {
  const site = useSiteData()

  useSeoMeta({
    title: () => {
      const current = site.page.value
      const meta = site.pageMeta.value
      if (!current) return meta.title
      return current.fields?.metaTitle || `${meta.title} - ${current.title || ''}`
    },
    description: () => site.page.value?.fields?.metaDescription || site.pageMeta.value.description,
    ogTitle: () => site.page.value?.fields?.metaTitle || site.pageMeta.value.title,
    ogDescription: () => site.page.value?.fields?.metaDescription || site.pageMeta.value.description,
    ogImage: () => site.pageMeta.value.shareImage,
    twitterDescription: () => site.page.value?.fields?.metaDescription || site.pageMeta.value.description,
    twitterImage: () => site.pageMeta.value.shareImage
  })
}
