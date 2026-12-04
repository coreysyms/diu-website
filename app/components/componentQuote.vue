<template>
    <section ref="rootEl" class="component quote">
        <div class="row" v-html="renderHTML(fields.leadText)" />
    </section>
</template>

<script setup>
import { documentToHtmlString } from '@contentful/rich-text-html-renderer'
import { INLINES, BLOCKS } from '@contentful/rich-text-types'

const props = defineProps(['fields'])

const options = {
  renderNode: {

    [BLOCKS.EMBEDDED_ENTRY]: (node) => { 
     //todo: this is not elegant, or really managable
      var itemFields = node.data.target.fields
      var compType = node.data.target.sys.contentType.sys.id
      var returnItem = ''

      if (compType === 'person') {
        //if (itemFields.headshot) returnItem += '<div class="image" style="background-image: url(\'' + itemFields.headshot.fields.file.url + '\');"  role="img" aria-label="' + itemFields.headshot.fields.title + '"></div>'
        if (itemFields.headshot) returnItem += `<div class="image"><img loading="lazy" onerror="this.src='${(itemFields.headshot.fields.file.url)}';" src="${(itemFields.headshot.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}"  role="img" aria-label="${(itemFields.headshot.fields.title)}" /></div>`

        returnItem += '<div class="person">'
        returnItem += '<h6>' + itemFields.fullName + '</h6>'
        returnItem += '<p>' + itemFields.titleRank
        if (itemFields.office) returnItem += '<br/>' + itemFields.office
        returnItem += '</p>'
        returnItem += '</div>'
      }

      if (compType === 'company') {
        //if (itemFields.logo) returnItem += '<div class="image company" style="background-image: url(\'' + itemFields.logo.fields.file.url + '\');"  role="img" aria-label="' + itemFields.logo.fields.title + '"></div>'
        if (itemFields.logo) returnItem += `<div class="image"><img loading="lazy" onerror="this.src='${(itemFields.logo.fields.file.url)}';" src="${(itemFields.logo.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}"  role="img" aria-label="${(itemFields.logo.fields.title)}" /></div>`

        returnItem += '<div class="person">'
        returnItem += '<h6>' + itemFields.companyName + '</h6>'
        returnItem += '</div>'
      }

      return returnItem
    },

    [INLINES.EMBEDDED_ENTRY]: (node) =>
      `<a href="/${(node.data.target.fields.slug)}" class="button">${( node.data.target.fields.title )}</a>`,
    
    [INLINES.ENTRY_HYPERLINK]: (node, next) =>
        `<a href="/${(node.data.target.fields.slug)}">${(next(node.content))} ${(node.content[0].value)}</a>`,
    
    [INLINES.HYPERLINK]: (node, next) => 
      `<a href="${node.data.uri}" target="_blank">${next(node.content)}</a>`
  }
}

const router = useRouter()
const rootEl = ref(null)
let _links = []

function renderHTML(html) {
    return documentToHtmlString(html, options)
}

function navigate(event) {
      let target = event.target
      let i = 0
      // Go throught 5 parents max to find a tag
      while (
        i < 5 &&
        !(target instanceof HTMLAnchorElement) &&
        target.parentNode
      ) {
        target = target.parentNode
        i++
      }
      // If target is still not a link, ignore
      if (!(target instanceof HTMLAnchorElement)) return
      return redirect(target, event)
}

function redirect(target, event) {
      const href = target.getAttribute('href')
      // Get link target, if local link, navigate with router link
      if (href && href[0] === '/') {
        event.preventDefault()
        router.push(href)
      }
}

function contentUpdated() {
      removeListeners()
      nextTick(() => {
        addListeners()
      })
}

function addListeners() {
      if (!rootEl.value) return
      _links = rootEl.value.getElementsByTagName('a')
      for (let i = 0; i < _links.length; i++) {
        _links[i].addEventListener('click', navigate, false)
      }
}

function removeListeners() {
      if (_links) {
        for (let i = 0; i < _links.length; i++) {
          _links[i].removeEventListener('click', navigate, false)
        }
        _links = []
      }
}

watch(() => props.fields?.leadText, contentUpdated)

onMounted(() => {
    nextTick(addListeners)
})

onBeforeUnmount(removeListeners)
</script>