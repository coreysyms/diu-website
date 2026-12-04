<template>
  <main id="maincontent" tabindex="-1" :class="pageData.fields.classes">
    <template v-if="pageData.fields.header">
    <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
    </template>


    <section class="what-we-do r-black">
        <div class="title">
            <p class="mono eyebrow">Who We Are / Our Mission</p>
            <h2 v-if="pageData.fields.header">What is the Department of War Innovation Unit</h2>
            <h1 v-else>What is the Department of War Innovation Unit</h1>
        </div>
        <div class="explainer">
            <div class="explain why">
                <h3>The "Why?"</h3>
                <ul>
                    <li>Launched in August 2015 as DIUx by Secretary of Defense Ash Carter</li>
                    <li>Commercial technology was advancing faster than defense R&amp;D</li>
                    <li>Adversaries were outpacing the U.S. in developing and adopting critical innovation</li>
                    <li>The Joint Forces were stuck with slow acquisitions cycles</li>
                    <li>Speed did not match operational needs</li>
                </ul>
            </div>

            <div class="explain problem">
                <h3>The Problem</h3>
                <ul>
                    <li>Traditional DoW acquisition methods are too slow</li>
                    <li>The barriers to entry into the DoW marketplace for first-time, nontraditional and small businesses are too high</li>
                    <li>The DoW relies on long, requirements-driven acquisitions and procurement cycles</li>
                    <li>This risk-averse environment blocks innovation before it can reach warfighters</li>
                </ul>
            </div>

            <div class="explain approach">
                <h3>The Approach</h3>
                <ul>
                    <li>DIU is a DoW "Field Activity," allowing for nimble operations to meet real Joint Force needs</li>
                    <li>Our open solicitations and OTA contracting authority awards prototype contracts in months, not years</li>
                    <li>Our team includes experts from the commercial sector, military and U.S. government</li>
                    <li>Our #1 goal is rapid prototyping, transition and delivering results</li>
                </ul>
            </div>
        </div>
        
        <div class="title">
            <h2>Converting Capitalism Into Combat Power</h2>
        </div>
    </section>

    <section class="r-black">
        <div class="technology-areas">
            <h2>Technology Areas Where We Overmatch Threats and Deliver Capability at Scale.</h2>
            <p class="mono">From Commercial Breakthrough to Warfighter Reality</p>
        </div>

        <BasePortfolioTiles />
    </section>


    <section class="r-cta">
        <div class="r-cta-container">
            <h2 class="mono eyebrow">Submit Your Solution</h2>
            <div class="r-cta-intro">
                <p>The mission is urgent, and we are your pathway. Whether you're a startup with a breakthrough or a warfighter with a gap, let's deliver the overmatch our warriors deserve.</p>
            </div>

            <div class="r-cta-hline"></div>

            <div class="r-cta-action-box">
                <p>Have a solution for our most critical gaps?</p>
                <div class="r-cta-action">
                    <p><nuxt-link to="/work-with-us/open-solicitations">View Open Solicitations</nuxt-link></p>
                </div>
            </div>

            <div class="r-cta-hline-two"></div>

            <div class="r-cta-sup-info">
                <div class="r-cta-credit mono">"Cassowary Vex" Suborbital Launch of Hypersonic Test Platform / Feb 2026</div>
                <div class="r-cta-credit">
                    <nuxt-link to="/latest/cassowary-vex-mission-success-diu-achieves-suborbital-launch-of-hypersonic" class="button mono">Cassowary Vex project spotlight &nearrow;</nuxt-link>
                </div>
            </div>
        </div>
    </section>

  </main>
</template>

<style scoped>

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

#maincontent:focus {
    outline: none;
}

a:focus-visible,
:deep(a:focus-visible),
.r-slider-overflow:focus-visible {
    outline: 3px solid #ffcc00;
    outline-offset: 3px;
    box-shadow: 0 0 0 6px var(--black);
}

:deep(header h1),
:deep(header .eyebrow) {
    color: var(--white);
}

:deep(header a:not(.button)) {
    color: var(--white);
    text-decoration: underline;
    text-underline-offset: 0.15em;
}


section {
    margin-top: 0;
    margin-bottom: 0;
    padding-top: 60px;
}

.r-black {
    background-color: var(--black);
    color: var(--white);
}

.what-we-do,
.what-we-do-for {
    border-bottom: solid 1px rgba(255,255,255,0.2);
}

.what-we-do .title {
    display: grid;
    grid-template-rows: 1fr auto;
    max-width: 82rem;
    margin: auto;
    text-align: center;
    justify-content: center;
    margin-bottom: 20px;
}

.what-we-do .title h1,
.what-we-do .title h2,
.what-we-do .title .eyebrow {
    color: var(--white);
}

.what-we-do .title .eyebrow {
    margin-top: 1.8571em;
    margin-bottom: 0;
    max-width: none;
}

.what-we-do > .title:last-child h2 {
    font-size: 1.5em;
    line-height: 1.4444em;
    margin-top: 1.2rem;
    margin-bottom: 0.75em;
}

.what-we-do .explainer {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: 1fr auto;
    max-width: 82rem;
    margin: auto;
    gap: 40px;
}

.what-we-do .explainer h3 {
    margin-top: 1.2rem;
    margin-bottom: 20px;
    font-size: 1.5em;
    line-height: 1.4444em;
    color: var(--white);
}

.what-we-do .explainer .explain {
    grid-column: span 2;
    padding: 0 40px;
    background: rgba(255,255,255,0.1);
}

.what-we-do .explainer .explain ul {
    margin: 0 0 20px;
    padding-left: 1.25rem;
}

.what-we-do .explainer .explain li {
    margin-bottom: 20px;
    color: var(--white);
}


@media screen and (max-width:950px) {
    .what-we-do .explainer .explain {
        grid-column: 1 / -1;
    }

    .what-we-do .explainer .explain:last-child {
        margin-bottom: 40px;
    }
}






.what-we-do-for .title {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: 1fr auto;
    max-width: 82rem;
    margin: auto;
}

.what-we-do-for .title h2 {
    grid-column: 1 / -1;
    color: var(--white);
}

.what-we-do-for .explainer {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: 1fr auto;
    max-width: 82rem;
    margin: 20px auto;
    gap: 40px;
}

.what-we-do-for .explainer h4,
.what-we-do-for .explainer .item {
    grid-column: span 2;
    margin:0;
    color: var(--white);
}

.what-we-do-for .explainer .item {
    padding: 20px;
    background: rgba(255,255,255,0.1);
}


@media screen and (max-width:82rem) {
    .what-we-do,
    .what-we-do-for {
       padding-left: 40px;
       padding-right: 40px;
    }
}

@media screen and (max-width:950px) {
    .what-we-do-for .explainer h4 {
        grid-column: 1 / -1;
        margin-top: 40px;
    }
    .what-we-do-for .explainer .item {
        grid-column: span 5;
    }
}



.technology-areas {
    max-width: 84rem;
    margin: auto;
    display: grid;
    grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 40px;
    grid-template-rows: auto 1fr;
    gap: 20px 0px;
}

.technology-areas h2 {
    color: var(--white);
    font-size: 44px;
    line-height: 55px;
    grid-column: 2 / 6;
}

.technology-areas p {
    grid-column: 7 / span 2;
    align-self: flex-end;
}

@media screen and (max-width:1000px) {
    .tech-areas-container {
        padding:0 10px;
        gap: 30px;
    }

    .btn-metal-silver {
        margin: 0;
    }

    .technology-areas h2 {
        font-size: 24px;
        line-height: 35px;
        grid-column: 1 / -1;
        grid-row: 2;
        margin-bottom: 20px;
        margin-top: 0;
    }

    .technology-areas p {
        align-self: flex-start;
        grid-column: 1 / -1;
        grid-row: 1;
        margin-bottom: 0;
    }
}


.btn-metal-silver {
    position: relative;
    overflow: hidden;
    font-weight: bold;
    text-shadow: 0 -1px 0 rgb(0 0 0 / 80%);
    border-radius: 2px;
    border: 1px solid #374449;
    padding: 4px;
    width: 100%;
    max-width: 84rem;
    margin: 20px auto;
    background: linear-gradient(45deg,
    rgba(255, 255, 255, 0.8) 0%,
    rgba(255, 255, 255, 0.7) 10%,
    var(--steel) 30%,
    #242c2f 70%);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 -2px 5px rgba(0, 0, 0, 0.15);
    transition: transform 0.1s ease, box-shadow 0.1s ease;
}

/* 2. THE SHIMMER GLINT LAYER */
.btn-metal-silver::before {
  content: '';
  position: absolute;
  top: 0;
  left: -150%;
  width: 100%;
  height: 100%;

  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.4) 30%,
    rgba(255, 255, 255, 0.7) 50%,
    rgba(255, 255, 255, 0.4) 70%,
    rgba(255, 255, 255, 0) 100%
  );
  
  transform: skewX(-25deg); 
}

@media (hover:hover) { 
    .btn-metal-silver:hover::before {
        animation: metalShimmer 0.75s ease-in-out forwards;
    }

    .btn-metal-silver:hover::after {
        content: normal;
    }
}

.tech-areas-container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: auto 1fr;
    gap: 20px;
    margin: auto;
    padding: 0 40px;
    max-width: 82rem;
}

.o-container {
    display: grid;
    grid-template-columns: 10px 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr 10px;
    border-radius: 4px;
    padding: 1px 1px 20px 1px;
    grid-column: span 3;
    gap: 20px;
    margin-bottom: 0;
}

.o-container img {
    grid-column: 1 / -1;
    border-radius: 2px;
    width: 100%;
    height: 200px;
    object-fit: cover;
    object-position: center;
}

.btn-metal-silver h3 {
    font-size: 43px;
    margin: 0;
    line-height: 51px;
    color: var(--white);
    grid-column: 2 / -2;
}

.btn-metal-silver h3 small {
    font-size: 50%;
}

.btn-metal-silver p {
    margin: 0 0 auto 0;
    font-size: 16px;
    grid-column: 2 / -2;
    color: var(--white);
}

/* The math to sweep the glint from left to right */
@keyframes metalShimmer {
  0% {
    left: -150%;
  }
  100% {
    left: 150%;
  }
}

/* Pressed State */
.btn-metal-silver:active {
  transform: translateY(2px);
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.2), 
    inset 0 2px 5px rgba(0, 0, 0, 0.4); 
}

@media screen and (min-width:1001px) {
        
    .crosscutter {
        grid-column: 1 / -1;
        max-width: none;
        padding: 0;
        grid-template-columns: 10px 1fr 1fr 1fr 1fr 1fr 1fr;
        margin-top: 0;
    }

    .crosscutter img {
        grid-column: 6 / -1;
        grid-row: 1;
        object-fit: cover;
        height: 200px;
        object-position: top;
        padding-top: 1px;
    }

    .crosscutter .text {
        grid-column: 2 / 6;
        grid-row: 1;
        align-self: center;
    }
}


@media screen and (max-width:1000px) {

    .o-container {
        padding: 1px 1px 20px 1px;
        grid-column: 1 / -1;
        gap: 20px;
    }

    .crosscutter .text {
        grid-column: 2 / -2;
        grid-row: 2;
    }

    .crosscutter img {
        object-position: top;
    }

    .btn-metal-silver h3 {
        font-size: 31px;
        margin: 20px 0 0 0;
        color: var(--white);
        grid-column: 2 / -2;
        grid-row: 2;
    }

    .btn-metal-silver p {
        margin: 0 0 20px 0;
        font-size: 16px;
        grid-column: 2 / -2;
        grid-row: 3;
    }
}



.r-cta {
    background-image: linear-gradient(180deg, rgba(2, 12, 15, 0.7) 0%, rgba(2, 12, 15, 0.35) 45%, rgba(2, 12, 15, 0.2) 100%), url('/images/3.0/home/rocket.jpg');
    background-size: cover;
    background-position: bottom;
    aspect-ratio: 4 / 3;
}

.r-cta-container {
    width: 100%;
    max-width: 84rem;
    margin: 80px auto auto auto;
    display: grid;
    grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px
}

.r-cta .eyebrow {
    grid-row: 1;
    grid-column: 2 / 3;
    color: var(--white);
    margin-top: 1.8571em;
    margin-bottom: 0;
    max-width: none;
    line-height: 1.4;
    font-weight: 400;
    justify-self: start;
    background-color: rgba(2, 12, 15, 0.92);
    padding: 0.35rem 0.6rem;
}

.r-cta-intro {
    grid-row: 1;
    grid-column: 5 / 8;
    margin-bottom: 80px;
}

.r-cta-intro p {
    font-size: 28px;
    line-height: 1.4;
    text-indent: 80px;
    color: var(--white);
    background-color: rgba(2, 12, 15, 0.92);
    padding: 0.75rem 1rem;
}

.r-cta-hline {
    border-top: solid 1px rgba(255,255,255,0.1);
    grid-row: 2;
    grid-column: 2 / -1;
    height: 1px;
}

.r-cta-action-box { 
    grid-row: 3;
    grid-column: 2 / 4;
    background-color: var(--blue);
    color: var(--white);
}

.r-cta-action-box > p {
    font-size: 28px;
    line-height: 36px;
    padding: 40px;
    max-width: 70%;
}

.r-cta-action-box .r-cta-action {
    border-top: solid 1px var(--black);
    width: 100%;
    position: relative;
}

.r-cta-action-box .r-cta-action p {
    padding: 20px 0px 0px 40px;
    font-size: 18px;
}

.r-cta-action-box .r-cta-action p a {
    color:var(--white);
    font-weight: inherit;
}

.r-cta-action-box .r-cta-action p a::after {
    content: none;
}

.r-cta-action-box .r-cta-action::after {
    content: "\2197\FE0E";
    position: absolute;
    text-align: center;
    right: 0;
    top: 0;
    border-left: solid 1px var(--black);
    aspect-ratio: 1 / 1;
    bottom: -1.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.r-cta-hline-two {
    border-top: solid 1px rgba(255,255,255,0.1);
    grid-row: 4;
    grid-column: 2 / -1;
    height: 1px;
}

.r-cta-sup-info {
    grid-row: 5;
    color: var(--white);
    grid-column: 7 / -2;
    margin-top: 40px;
    background-color: rgba(2, 12, 15, 0.92);
    padding: 1rem;
}


@media screen and (max-width:1100px) {
    .r-cta {
        padding: 1.5rem 1rem 1rem 1rem;
    }
    
    .r-cta .eyebrow {
        grid-column: 1 / -1;
        margin-bottom: 20px;
    }

    .r-cta-intro {
        grid-column: 1 / -1;
        grid-row: 2;
    }

    .r-cta-intro p {
        text-indent: 0;
    }

    .r-cta-hline,
    .r-cta-hline-two {
        display: none;
    }

    .r-cta-sup-info {
        grid-row: 3;
        grid-column: 1 / 6;
    }

    .r-cta-action-box {
        grid-row: 4;
        grid-column: 1 / -1;
        margin-top: 80px;
    }
}


</style>

<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)

usePageSeo()
</script>
