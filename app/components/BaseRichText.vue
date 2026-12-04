<template>
  <div ref="rootEl" :class="classes" v-html="renderHTML(content)"></div>
</template>

<script setup>
import { documentToHtmlString } from '@contentful/rich-text-html-renderer'
import { INLINES, BLOCKS, MARKS } from '@contentful/rich-text-types'

const props = defineProps({
  content: {
    type: Object,
    required: true,
    default: ''
  },
  classes: {
    type: String,
    required: false,
    default: ''
  }
})

const router = useRouter()
const rootEl = ref(null)
let _links = []

const options = {
  renderMark: {
    [MARKS.BOLD]: (text) => `<strong>${text}</strong>`,
  },
  renderNode: {
    [BLOCKS.EMBEDDED_ENTRY]: (node) => { 
      //todo: this is not elegant, or really managable
      var itemFields = node.data.target.fields;
      var contentType = node.data.target.sys.contentType.sys.id;

      var returnItem;

      if (contentType === 'pages') {
        returnItem = '<div class="teaser feature blue page';
        if (itemFields.classes) returnItem += ' ' + itemFields.classes;
        returnItem += '">';
        //removed for s3 if (itemFields.ctaImage) returnItem += '<div class="image" style="background-image: url(\'' + itemFields.ctaImage.fields.file.url + '\');" role="img" aria-label="' + itemFields.ctaImage.fields.title + '"></div>'
        
        if (itemFields.ctaImage) returnItem += `<div class="image"><img loading="lazy" onerror="this.src='${(itemFields.ctaImage.fields.file.url)}';" src="${(itemFields.ctaImage.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}"  role="img" aria-label="${(itemFields.ctaImage.fields.title)}" /></div>`;

        returnItem += '<div class="text"><h4>' + itemFields.title + '</h4>';
        if (itemFields.metaDescription) returnItem += '<p>' + itemFields.metaDescription + '</p>';
        
        if (itemFields.ctaTeaser) returnItem += '<div class="action"><h6>' + itemFields.ctaTeaser + '</h6>';
        if (itemFields.cta) returnItem += '<a href="/'+ itemFields.slug +'" class="button white">' + itemFields.cta + '</a>';
        if (itemFields.ctaTeaser) returnItem += '</div>';

        returnItem += '</div>';
        returnItem += '</a></div>';
      }

      if (contentType === 'person') {
        returnItem = '<div class="teaser person">';
        returnItem += '<a href="/team/'+ itemFields.slug +'">';
        //removed for s3 if (itemFields.headshot) returnItem += '<div class="image" style="background-image: url(\'' + itemFields.headshot.fields.file.url + '\');" role="img" aria-label="' + itemFields.headshot.fields.title + '"></div>'
        
        if (itemFields.headshot) returnItem += `<div class="image"><img loading="lazy" onerror="this.src='${(itemFields.headshot.fields.file.url)}';" src="${(itemFields.headshot.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}"  role="img" aria-label="${(itemFields.headshot.fields.title)}" /></div>`;
        else returnItem += '<div class="image"></div>'

        returnItem += '<div class="text">'
        returnItem += '<h6>' + itemFields.fullName + '</h6>'
        returnItem += '<p>' + itemFields.titleRank + '</p>'
        returnItem += '<p>' + itemFields.office + '</p>'

        returnItem += '</div></a>';
        returnItem += '</div>';
      }

      if (contentType === 'latest') {
        
        function formatTimeDate(date) {
            var fd = new Date(date);
            var monthArray = ["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"];
            return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear();
        }

        returnItem = '<div class="teaser latest">'
        if (itemFields.externalLink) returnItem += '<a href="' + itemFields.externalLink + '" target="_blank" rel="noreferrer">';
        else returnItem += '<a href="/latest/'+ itemFields.slug +'">';
        
        //removed for s3 - if (itemFields.ctaImage) returnItem += '<div class="image" style="background-image: url(\'' + itemFields.ctaImage.fields.file.url + '\');" role="img" aria-label="' + itemFields.ctaImage.fields.title + '"></div>'
        if (itemFields.ctaImage) returnItem += `<div class="image"><img loading="lazy" onerror="this.src='${(itemFields.ctaImage.fields.file.url)}';" src="${(itemFields.ctaImage.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}"  role="img" aria-label="${(itemFields.ctaImage.fields.title)}" /></div>`;

        else returnItem += '<div class="image"></div>'

        returnItem += '<div class="text">'
        returnItem += '<h6 class="eyebrow">' + itemFields.category + ' | ' + formatTimeDate(itemFields.publishDate) + '</h6>'
        returnItem += '<h6>' + (itemFields.cta ? itemFields.cta : itemFields.title) + '</h6>'
        
        if (itemFields.source) returnItem += '<p>' + itemFields.source.fields.companyName + '</p>'

        returnItem += '</div></a>';
        returnItem += '</div>';
      }


      if (contentType === 'aoiCta' && itemFields.type === 'DoDSubmission') {
        returnItem = '<div class="cta dod-submission">'
        returnItem += '<form>'
        returnItem += '<input type="text" name="fullname" placeholder="Full Name" />'
        returnItem += '<input type="email" name="email" placeholder="Email Address" />'
        returnItem += '</form>'
        returnItem += '<p class="target"><a href="/' + itemFields.target.fields.slug + '" class="button white">' + itemFields.actionText + '</a></p>'
        returnItem += '</div>'
      }

      if (contentType === 'aoiCta' && itemFields.type === 'ComChallenge') {
        returnItem = '<div class="cta com-challenge">'
        returnItem += '<p id="message" class="openaois-message">' + itemFields.message + '</p>'
        /*returnItem += '<p id="message" class="openaois-message">We currently have [x Open] Solicitations and [y 1 Open Challenge]. We are excited to explore your solutions.</p>'*/
        returnItem += '<p class="target"><a href="/' + itemFields.target.fields.slug + '" class="button white submission">' + itemFields.actionText + '</a>'
        /*returnItem += '<br/><a href="/latest/diu-and-nsin-present-blue-uas-refresh-challenge" class="button white">Submit To the Challenge</a></p>'*/
        returnItem += '</div>'
      }

      if (contentType === 'component' && itemFields.type === 'Table') {
        
        returnItem = '<div class="row table-container">';
        returnItem += '<div class="table" data-columns="' + itemFields.table.tableData[0].length + '">'

        for (var tr=0; tr<=itemFields.table.tableData.length-1; tr++) {

          for (var td=0; td<=itemFields.table.tableData[tr].length-1; td++) {
            if (tr === 0) returnItem += '<div class="table-header"><h6>' + itemFields.table.tableData[tr][td] + '</h6></div>'
            else returnItem += '<div class="table-cell"><p>' + itemFields.table.tableData[tr][td] + '</p></div>'
          }

        }
        returnItem += '</div>'
        returnItem += '</div>'
      }

      if (contentType === 'embed') {
        if (itemFields.sideText) {
          returnItem = '<div class="embedPlusText">';
          returnItem += '<div class="text">'
          returnItem += documentToHtmlString(itemFields.sideText);
          returnItem += '</div>';
          returnItem += '<div class="embed">';
          returnItem += itemFields.embed;
          returnItem += '</div></div>';
        } else {
          returnItem = '<div class="embed">';
          returnItem += itemFields.embed;
          returnItem += '</div>';
        }
      }

      if (contentType === 'blockGrid') {
        returnItem = `<div class="blockgrid up-${(itemFields.desktopRowCount)} mobile-${(itemFields.mobileRowCount)}">`
        
        for (var b=0; b<=itemFields.blocks.length-1; b++) {
          var blockContentType = itemFields.blocks[b].sys.contentType.sys.id;
          
          if (blockContentType === 'blocks') {
            //var isImage = itemFields.blocks[b].fields.body.content.find(obj => obj.nodeType == 'embedded-asset-block');
            
            returnItem += `<div class="block ${(itemFields.blocks[b].fields.backgroundColor) || ''}">`;
            //if (isImage && isImage.data.target.fields.file?.url) returnItem += `<div class="image"><img src="${( isImage.data.target.fields.file.url )}" alt="${( isImage.data.target.fields.title )}" loading="lazy" /></div>`
            returnItem += '<div class="text">' + documentToHtmlString(itemFields.blocks[b].fields.body, options) + '</div>';
            returnItem += '</div>';
          }

          if (blockContentType === 'person') {
            var person = itemFields.blocks[b];
            returnItem += '<div class="teaser person">'
            returnItem += `<a href="/team/${(person.fields.slug)}">`
            //returnItem += `<div class="image" style="background-image: url('${(person.fields.headshot.fields.file.url)}');" role="img" aria-label="${(person.fields.fullName)}"></div>`
            
            returnItem += `<div class="image"><img loading="lazy" onerror="this.src='${(person.fields.headshot.fields.file.url)}';" src="${(person.fields.headshot.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}"  role="img" aria-label="${(person.fields.fullName)}" /></div>`;

            returnItem += '<div class="text">'
            returnItem += `<h6>${(person.fields.fullName)}</h6>`
            returnItem += `<p>${(person.fields.titleRank)}</p>`
            returnItem += `<p>${(person.fields.office)}</p>`
            returnItem += '</div>'
            returnItem += '</a>'
            returnItem += '</div>'
          }

        }
        returnItem += `</div>`
      }

      if (contentType === 'image') {
        returnItem = `<div class="image ${(itemFields.imageAlignment)}">`;
        //returnItem += `<img src="${(itemFields.image.fields.file.url)}" loading="lazy" />`;
        returnItem +=  `<img loading="lazy" onerror="this.src='${(itemFields.image.fields.file.url)}';" src="${(itemFields.image.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}" alt="${(itemFields.image.fields.title)}" loading="lazy" />`;
        if (itemFields.image.fields.description) returnItem += '<p><small>'+itemFields.image.fields.description+'</small></p>';
        returnItem += `</div>`
      }
      
      if (contentType === 'accordion') {
        returnItem = `<div class="accordion">`
        if (itemFields.accordionHeading) returnItem += `<div class="row"><h4>${itemFields.accordionHeading}</h4></div>`
        returnItem += `<div class="row">`
        returnItem += `<div class="tabs">`
        for (var i=0; i<itemFields.items.length; i++) {
          var item = itemFields.items[i];
          returnItem += `<div class="tab">`
          returnItem += `<input type="checkbox" id="item-${node.data.target.sys.id}-${item.sys.id}">`
          returnItem += `<label class="tab-label" for="item-${node.data.target.sys.id}-${item.sys.id}">${item.fields.title}</label>`
          returnItem += `<div class="tab-content">`
          returnItem += `<div class="richtext">`
          returnItem += documentToHtmlString(item.fields.content)
          returnItem += `</div></div></div>`
        }
          returnItem += `</div></div></div>`

      }
      
      return returnItem;

    },

    [INLINES.EMBEDDED_ENTRY]: (node) => {
        if (node.data.target.fields.ctaExternalLink) {
          if (node.data.target.fields.ctaTeaser) {
            var teaserbox = '<div class="teaserbox">'
            teaserbox += '<div class="teaserboxText">'
            teaserbox += node.data.target.fields.ctaTeaser
            teaserbox += '</div>'
            teaserbox += `<div class="teaserboxLink"><a href="${(node.data.target.fields.ctaExternalLink)}" class="button" target="_blank" data-cta="${(node.data.target.fields.cta)}" data-title="${(node.data.target.fields.title)}"></a></div>`
            teaserbox += '</div>'
            return teaserbox;
          } else {
            return `<a href="${(node.data.target.fields.ctaExternalLink)}" class="button" data-cta="${(node.data.target.fields.cta)}" target="_blank" data-title="${(node.data.target.fields.title)}"></a>`
          }
        } else {
          return `<a href="/${(node.data.target.fields.slug)}" class="button" data-cta="${(node.data.target.fields.cta)}" data-title="${(node.data.target.fields.title)}"></a>`
        }
    },
    [BLOCKS.EMBEDDED_ASSET]: (node, next) => { 
      if (node.data.target.fields.file.contentType.includes('image')) {
        var returnstr = '<div class="image">'; //<img src="' + node.data.target.fields.file.url +'" alt="' + node.data.target.fields.title + '" loading="lazy" />'
        returnstr += `<img loading="lazy" onerror="this.src='${(node.data.target.fields.file.url)}';" src="${(node.data.target.fields.file.url).replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}" alt="${(node.data.target.fields.title)}" loading="lazy" />`;
        if (node.data.target.fields.description) returnstr += '<p><small>'+node.data.target.fields.description+'</small></p>';
        returnstr += '</div>'
        return returnstr;
      } else { 
        return `<a href="/${(node.data.target.fields.file.url.replace(/\/\/assets.ctfassets.net|\/\/downloads.ctfassets.net/g,'//s3.us-gov-west-1.amazonaws.com/assets.diu.mil'))}" class="button" target="_blank">${(node.data.target.fields.title)}</a>`
      }
    },

    [INLINES.ASSET_HYPERLINK]: (node, next) =>
        `<a href="https://${(node.data.target.fields.file.url.replace(/\/\/assets.ctfassets.net|\/\/downloads.ctfassets.net/g,'//s3.us-gov-west-1.amazonaws.com/assets.diu.mil'))}" target="_blank">${(next(node.content))}</a>`,
    
    [INLINES.ENTRY_HYPERLINK]: (node, next) =>
        `<a href="/${(node.data.target.fields.slug)}">${(next(node.content))}</a>`,
    
    [INLINES.HYPERLINK]: (node, next) => {
      if (node.data.uri.includes('#')) {
        return `<a href="${node.data.uri}">${next(node.content)}</a>`
      } else if (node.data.uri.includes("//assets.ctfassets.net/") || node.data.uri.includes("//downloads.ctfassets.net/")) { 
        return `<a href="${node.data.uri.replace(/\/\/assets.ctfassets.net|\/\/downloads.ctfassets.net/g,'//s3.us-gov-west-1.amazonaws.com/assets.diu.mil')}"}" target="_blank" rel="noreferrer">${next(node.content)}</a>`
      } else if (node.data.uri.includes("//images.ctfassets.net/")) { 
        return `<a href="${node.data.uri.replace('//images.ctfassets.net/','//s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')}"}" target="_blank" rel="noreferrer">${next(node.content)}</a>`
      } else {
        return `<a href="${node.data.uri}" target="_blank" rel="noreferrer">${next(node.content)}</a>`
      }
    }
  }
}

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

watch(() => props.content, contentUpdated)

onMounted(() => {
    nextTick(addListeners)
})

onBeforeUnmount(removeListeners)
</script>