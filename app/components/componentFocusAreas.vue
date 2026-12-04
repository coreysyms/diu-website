<template>
  <!--
<section class="component slider">
  <div class="row slider-nav-wrapper">
    <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>

    <div class="slider-nav" data-active="1">
      <div v-for="(areanav, index) in focusAreas" v-bind:key="'nav'+areanav.sys.id" class="slider-nav-item" @click="changeSlides(index)">
        {{ areanav.fields.title }}
      </div>
    </div>
  </div>
  
  <div class="slider-wrapper">
    <div class="slider-container" :style="'--n:' + totalAreas + '; --i:1'">
      <div v-for="area in focusAreas" v-bind:key="area.sys.id" class="slider-item">
        <div v-if="area.fields.image" class="image" :style="{ backgroundImage: `url('${area.fields.image.fields.file.url}')` }" role="img" :aria-label="area.fields.image.fields.title"></div>

        <div class="text">
          <h4>{{ area.fields.title }}</h4>
          <p>{{ area.fields.description }}</p>
          <nuxt-link :to="{ path: '/solutions/portfolio', hash: '#' + area.fields.title.replace(/\s/g, '') }" class="button white">More On {{ area.fields.title }}</nuxt-link>
        </div>
      </div>
    </div>
  </div>
</section>
-->
<section class="component slider">
   <div class="row slider-nav-wrapper">
      <div class="richtext">
         <h4>Areas We Focus On</h4>
         <p></p>
      </div>
      <div data-active="1" class="slider-nav">
         <div class="slider-nav-item" @click="changeSlides(0)">
            Artificial Intelligence
         </div>
         <div class="slider-nav-item" @click="changeSlides(1)">
            Autonomy
         </div>
         <div class="slider-nav-item" @click="changeSlides(2)">
            Cyber and Telecom
         </div>
         <div class="slider-nav-item" @click="changeSlides(3)">
            Emerging Technology
         </div>
         <div class="slider-nav-item" @click="changeSlides(4)">
            Energy
         </div>
         <div class="slider-nav-item" @click="changeSlides(5)">
            Human Systems
         </div>
         <div class="slider-nav-item" @click="changeSlides(6)">
            Space
         </div>
      </div>
   </div>
   <div class="slider-wrapper">
      <div class="slider-container" style="--n: 7; --i: 1;">
         <div class="slider-item">
            <div role="img" aria-label="Artificial Intelligence" class="image">
              <img class="image" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/1JUNYXUQCtcZHbgWsaZucN/c40ffbfa7750fad0f6c1c751d9184259/Artificial_Intelligence.jpg" />
            </div>
            <div class="text">
               <h4>Artificial Intelligence</h4>
               <p>Applying artificial intelligence and machine learning to accelerate critical decision making and operational impact</p>
               <a href="/solutions/portfolio#ArtificialIntelligence" class="button white">More On Artificial Intelligence</a>
            </div>
         </div>
         <div class="slider-item">
            <div role="img" aria-label="Autonomy" class="image">
              <img class="image" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/3W9nlNhhXHnlMiCytsMh0b/3307c222aa0dd05f00f340301d37c3ed/Autonomy_focus_area.jpg" />
            </div>
            <div class="text">
               <h4>Autonomy</h4>
               <p>Accelerating the adoption and scaling of trusted commercial autonomy and improving our ability to counter adversarial systems</p>
               <a href="/solutions/portfolio#Autonomy" class="button white">More On Autonomy</a>
            </div>
         </div>
         <div class="slider-item">
            <div role="img" aria-label="Cyber" class="image">
              <img class="image" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/1piDhWfIPWEombvtyNST8J/8ba077955a8ca60d4639276fdfbb0f50/Cyber.jpg" />
            </div>
            
            <div class="text">
               <h4>Cyber and Telecom</h4>
               <p>Securing and protecting the DoD's computer networks, warfighting systems, critical infrastructure and information from attacks to enable communications and enhance situational awareness</p>
               <a href="/solutions/portfolio#CyberandTelecom" class="button white">More On Cyber and Telecom</a>
            </div>
         </div>
         <div class="slider-item">
            <div role="img" aria-label="Emerging Technologies" class="image">
              <img class="image" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/2YGshDhxKiLFEPElaXHQvN/c3cf354ca11e8d731a1e885c53aceab3/EmergingTechnologies_focus-area.png" />
            </div>
            
            <div class="text">
               <h4>Emerging Technology</h4>
               <p>Advancing initiatives derived from  multi-disciplinary, deep-tech offerings from the commercial and non-traditional ecosystems that do not have a clear, well established pathway within the Department of Defense. </p>
               <a href="/solutions/portfolio#EmergingTechnology" class="button white">More On Emerging Technology</a>
            </div>
         </div>
         <div class="slider-item">
            <div role="img" aria-label="Energy" class="image">
              <img class="image" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/2FyGNZxzVitCOw5QklOUi3/aa5c06fbca177c21b80fc6ffabbfa1f7/Energy_3__1_.jpg" />
            </div>
            <div class="text">
               <h4>Energy</h4>
               <p>Leveraging advancements in the commercial sector to strengthen resilience on military installations and enhance operational energy capabilities.</p>
               <a href="/solutions/portfolio#Energy" class="button white">More On Energy</a>
            </div>
         </div>
         <div class="slider-item">
            <div role="img" aria-label="Human Systems" class="image">
              <img class="image" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/sy79cUHWRUPG12Mtckjvr/621ddd89020abdda98f395d6c2c0377a/Human_Systems.jpg" />
            </div>
            <div class="text">
               <h4>Human Systems</h4>
               <p>Optimizing the human system and its enabling platforms through enhanced equipment, innovative training, and novel health applications</p>
               <a href="/solutions/portfolio#HumanSystems" class="button white">More On Human Systems</a>
            </div>
         </div>
         <div class="slider-item">
            <div role="img" aria-label="Space" class="image">
              <img class="image" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/7tSO3LipVfSrvFAw4LK7gI/1dc512240575dc87444a9c779d305dad/Space.jpg" />
            </div>
            <div class="text">
               <h4>Space</h4>
               <p>Developing on-demand access to space, persistent satellite capabilities, and broadband space data transfer</p>
               <a href="/solutions/portfolio#Space" class="button white">More On Space</a>
            </div>
         </div>
      </div>
   </div>
</section>
</template>

<script setup>
defineProps(['fields'])

const focusAreas = ref(null)
const totalAreas = ref(null)

function changeSlides(slide) {
      document.querySelector('.slider-container').style.setProperty('--i', slide);
      document.querySelector('.slider-nav').setAttribute('data-active', slide);
}

function initSlider() {
      const _C = document.querySelector('.slider-container'),
        _Nav = document.querySelector('.slider-nav'),
        N = _C.children.length, NF = 30, 
        TFN = {
          'linear': function(k) { return k }, 
          'ease-in': function(k, e = 1.675) {
            return Math.pow(k, e)
          }, 
          'ease-out': function(k, e = 1.675) {
            return 1 - Math.pow(1 - k, e)
          }, 
          'ease-in-out': function(k) {
            return .5*(Math.sin((k - .5)*Math.PI) + 1)
          },
          'bounce-out': function(k, a = 2.75, b = 1.5) {
            return 1 - Math.pow(1 - k, a)*Math.abs(Math.cos(Math.pow(k, b)*(n + .5)*Math.PI))
          }
        };

        let i = 1, x0 = null, locked = false, w, ini, fin, rID = null, anf, n;

        function stopAni() {
          cancelAnimationFrame(rID);
          rID = null
        };

        function ani(cf = 0) {
          _C.style.setProperty('--i', ini + (fin - ini)*TFN['ease-out'](cf/anf));
          _Nav.setAttribute('data-active', ini + (fin - ini)*TFN['ease-out'](cf/anf));
          
          if(cf === anf) {
            stopAni();
            return
          }
          
          rID = requestAnimationFrame(ani.bind(this, ++cf))
        };

        function unify(e) {	return e.changedTouches ? e.changedTouches[0] : e };

        function lock(e) {
          x0 = unify(e).clientX;
          i = isNaN(Math.floor(_C.style.getPropertyValue('--i'))) ? 1 : Math.floor(_C.style.getPropertyValue('--i'))
          locked = true
        };

        function drag(e) {
          e.preventDefault();
          
          if(locked) {
            let dx = unify(e).clientX - x0, f = +(dx/w).toFixed(2);
            
            _C.style.setProperty('--i', i - f)
            _Nav.setAttribute('data-active', i - f)
          }
        };

        function move(e) {
          if(locked) {
            let dx = unify(e).clientX - x0, 
                s = Math.sign(dx), 
                f = +(s*dx/w).toFixed(2);
            
            ini = i - s*f;

            if((i > 0 || s < 0) && (i < N - 1 || s > 0) && f > .2) {
              i -= s;
              f = 1 - f
            }

            fin = i;
            anf = Math.round(f*NF);
            n = 2 + Math.round(f)
            ani();
            x0 = null;
            locked = false;
          }
        };

        function size() { w = window.innerWidth };

        size();
        _C.style.setProperty('--n', N);

        addEventListener('resize', size, false);

        _C.addEventListener('mousedown', lock, false);
        _C.addEventListener('touchstart', lock, false);

        _C.addEventListener('mousemove', drag, false);
        _C.addEventListener('touchmove', drag, false);

        _C.addEventListener('mouseup', move, false);
        _C.addEventListener('touchend', move, false);
}

onMounted(() => {
    nextTick(() => {
      if (window.innerWidth >= 401) initSlider();
    });
    /*
    const res = await $fetch('/api/contentful/entries', { method: 'POST', body: { preview: false, query: {'content_type': 'focusAreas', 'include' : '3', 'order' : 'fields.title' } } })
        focusAreas.value = res.items;
        totalAreas.value = res.items.length;

        nextTick(() => {
          if (window.innerWidth >= 401) initSlider();
        });
    */
})
</script>
