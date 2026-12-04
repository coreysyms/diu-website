<template>

<main id="maincontent" tabindex="-1">
    <header>
        <div class="r-header">
            <div class="text">
                <p class="mono eyebrow">We Are - The Department of War Innovation Unit</p>
                <h1>10x</h1>
                <p class="i-lead">The 10x portfolio is built on speed, radical cost reduction, and scaling production. We seek game-changing improvements in capability through focused projects that deliver on accelerated timelines, as well as step-change investments that produce overmatch. The objective is an order of magnitude — capability, cost, and timeline gains compound into decisive impact. Cost reduction is deliberate — flagship programs collapse per-unit cost to free acquisition budget, enable larger buys, and reduce or eliminate the need for exquisite assets. The standard is decisive lethality advantage.</p>
                <div class="image-container">
                    <img alt="" src="/images/3.0/10x/header.jpg" />
                </div>
            </div>
        </div>
    </header>

    <section class="r-black">
        <div class="intro-container">
            <h2>High Volume. Low Cost. Max Lethality.</h2>
            <p class="mono eyebrow">The areas we focus:</p>
        </div>
            
        <div class="focus-areas-container">
            <div class="focus-area mono">Sustainment</div>
            <div class="focus-area mono">Force Resilience</div>
            <div class="focus-area mono">Scaled Combat Power</div>
            <div class="focus-area mono">Future Warfighter</div>

        </div>

        <div class="r-slider-container">
            <p class="mono eyebrow">OPEN PATHWAYS TO WORKING WITH US</p>
            <div
                id="r-slider-id"
                class="r-slider-overflow"
                role="region"
                aria-label="Open pathways to working with DIU"
                tabindex="0"
            >
                <div class="r-slider">
                    <nuxt-link v-for="item in filteredAois" v-bind:key="item.sys_id" :to="'/work-with-us/submit-solution/' + item.number" draggable="false" class="r-slide">
                        <div class="r-slide-text">
                            <p class="mono eyebrow">10x</p>
                            <p>{{ item.u_aoi_title }}</p>
                        </div>
                        <div class="r-slide-action mono" aria-hidden="true"></div>
                    </nuxt-link>

                    <nuxt-link to="/work-with-us/company-interest" draggable="false" class="r-slide">
                        <div class="r-slide-text">
                            <p class="mono eyebrow">Connect with Us</p>
                            <p>Interested in connecting with DIU? Start here.</p>
                        </div>
                        <div class="r-slide-action mono" aria-hidden="true"></div>
                    </nuxt-link>
                </div>
            </div>
        </div>
    </section>

    <section class="r-black">
        <div class="leadership">
            <p class="mono eyebrow">Portfolio Leadership</p>
            <h2>We bring experience from both the commercial sector and the joint force.</h2>
            <div class="member-blocks">
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/chris-murphy.png" />
                    <p><strong>Chris Murphy</strong><br/>Acting Director</p>
                </div>
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/1uwGIedl5GeJm8b3bPAbf4/9f653e162f7a5d0fe7cb88dab71684b4/Higier_Andrew_adobe_express.jpeg" />
                    <p><strong>Andrew Higier</strong><br/>Deputy Director</p>
                </div>
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/Z09eUMZ5sUZEhB2709FY0/46c28b5c50530ddd0b0722e0a46f81c9/Whitchurch__Christian_03_adobe_express__1_.jpeg" />
                    <p><strong>Christian Whitchurch</strong><br/>Deputy Director</p>
                </div>
            </div>
        </div>
    </section>

    <section class="r-cta">
        <div class="r-cta-container">
            <p class="mono eyebrow">Submit Your Solution</p>
            <div class="r-cta-intro">
                <p>The mission is urgent, and we are your pathway. Whether you're a startup with a breakthrough or a warfighter with a gap, let's deliver the overmatch our warriors deserve.</p>
            </div>

            <div class="r-cta-hline"></div>

            <div class="r-cta-action-box">
                <p>Have a 10x solution for our most critical gaps?</p>
                <div class="r-cta-action">
                    <p><nuxt-link to="/work-with-us/open-solicitations">View Open Solicitations</nuxt-link></p>
                </div>
            </div>

            <div class="r-cta-hline-two"></div>

            <div class="r-cta-sup-info">
                <div class="r-cta-credit mono">Virtual Training for Air Dominance (VTRAD) / Nov 2023</div>
            </div>
        </div>
    </section>
</main>

</template>


<script setup>
definePageMeta({ layout: 'redux' })

const site = useSiteData()
const aois = computed(() => site.aois.value || [])

const filteredAois = computed(() => {
  if (!aois.value) return []
  return aois.value.filter(item => item.portfolio_id === 'a0Lcr000004sxf7EAA')
})

usePageSeo()

onMounted(() => {
  if (import.meta.client) {
        const sliderContainer = document.querySelector('.r-slider-overflow');
        if (!sliderContainer) return;

        let isDown = false;
        let startX;
        let scrollLeft;
        
        // We will use these to track exactly where the mouse started and ended
        let downX = 0;
        let downY = 0;

        // Prevent native browser drag mechanics completely
        sliderContainer.addEventListener('dragstart', (e) => e.preventDefault());

        sliderContainer.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            e.preventDefault();
            const direction = e.key === 'ArrowRight' ? 1 : -1;
            sliderContainer.scrollBy({ left: direction * 280, behavior: 'smooth' });
        });

        sliderContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            sliderContainer.style.scrollSnapType = 'none';
            
            // Track the exact pixel coordinates where the mouse went down
            downX = e.pageX;
            downY = e.pageY;
            
            startX = e.pageX - sliderContainer.offsetLeft;
            scrollLeft = sliderContainer.scrollLeft;
            
            sliderContainer.classList.add('dragging');
        });

        sliderContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault(); // Prevents text selection/accidental scrolling artifacts
            
            const x = e.pageX - sliderContainer.offsetLeft;
            const walk = (x - startX) * 1.5;
            sliderContainer.scrollLeft = scrollLeft - walk;
        });

        // We catch the click on the "Capture" phase (on the way down to the <a> tag)
        sliderContainer.addEventListener('click', (e) => {
            // Calculate exactly how many pixels the mouse moved between mousedown and click
            const moveX = Math.abs(e.pageX - downX);
            const moveY = Math.abs(e.pageY - downY);

            // If the user moved the mouse more than 6 pixels in any direction, 
            // they were trying to drag. KILL THE CLICK.
            if (moveX > 6 || moveY > 6) {
                e.preventDefault();
                e.stopPropagation();
            }
        }, { capture: true }); // Crucial: intercepts the click before the <a> tag receives it

        const resetDragState = () => {
            if (!isDown) return;
            isDown = false;
            sliderContainer.style.scrollSnapType = 'x mandatory';
            sliderContainer.classList.remove('dragging');
        };

        window.addEventListener('mouseup', resetDragState);
        sliderContainer.addEventListener('mouseleave', resetDragState);
    }
})
</script>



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
.r-slider-overflow:focus-visible {
    outline: 3px solid #ffcc00;
    outline-offset: 3px;
    box-shadow: 0 0 0 6px var(--black);
}



    header {
        background-color: var(--black);
    }

    header h1 {
        color:var(--white);
        line-height: clamp(3rem, 6vw, 72px);
        font-size: clamp(2.5rem, 5vw, 65px);
    }

    header .r-header {
        max-width: 84rem;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
    }

    header .r-header .text {
        grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
        grid-template-rows: auto 1fr;
        gap: 20px;
    }

    header .r-header .text .eyebrow {
        grid-column: 2 / -2;
        color: var(--white);
    }

     header .r-header .text h1 {
        grid-column: 2 / -2;
        color: var(--white);
     }

    header .r-header .text .i-lead {
        grid-column: 2 / 4;
        font-size: 16px;
        line-height: 26px;
        text-indent: 100px;
        align-content: end;
        margin-bottom: 0;
    }

    header .image-container {
        aspect-ratio: 16/9;
        grid-row: 3;
        grid-column: 4 / -1;
    }

    @media screen and (max-width:1000px) {
        header .r-header {
            height: auto;
        }

        header .r-header .text .eyebrow {
            grid-column: 2 / -2;
        }

        header .r-header .text h1 {
            grid-column: 2 / -2;
        }

        header .r-header .text .i-lead {
            grid-column: 2 / -4;
            margin-top: 0;
            margin-bottom: auto;
        }

        header .image-container {
            grid-column: 6 / -1;
        }
    }

    @media screen and (max-width:600px) {
        header .r-header .text .i-lead {
            grid-column: 2 / -2;
            margin-top: 0;
            margin-bottom: auto;
        }

        header .image-container {
            grid-column: 2 / -1;
        }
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

    .intro-container {
        max-width: calc(84rem - 80px);
        margin: 80px auto auto auto;
        display: grid;
        grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
        grid-template-rows: auto 1fr;
        gap: 0px;
        padding: 0 40px;
    }

    .intro-container h2 {
        grid-row: 1;
        grid-column: 2 / 6;
        color: var(--steel);
    }

    .intro-container .eyebrow {
        grid-row: 1;
        grid-column: 7 / span 2;
        align-self: center;
        color: var(--steel);
        margin-top: 1.8571em;
        margin-bottom: 0;
        max-width: none;
    }

    @media screen and (max-width:700px) {
        .intro-container h2 {
            max-width: 100%;
            grid-column: 1 / -1;
        }

        .intro-container .eyebrow {
            grid-column: span 3 / -1;
            grid-row: 2;
            margin: auto 0 20px auto;
        }
    }

    .focus-areas-container {
        max-width: calc(84rem - 80px);
        margin: auto;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
        grid-template-rows: auto 1fr;
        gap: 0px;
        padding: 0 40px;
    }

    .focus-area {
        grid-column: span 2;
        align-content: center;
        justify-content: center;
        text-align: center;
        padding: 40px;
        color: var(--steel);
        border-top: solid 1px var(--steel);
        border-bottom: solid 1px var(--steel);
        font-size: 14px;
    }

    .focus-area:nth-child(2),
    .focus-area:nth-child(3),
    .focus-area:nth-child(4) {
        border-left: solid 1px var(--steel);
    }


    @media screen and (max-width:700px) {
       .focus-area {
            grid-column: span 4;
       }

       .focus-area:nth-child(3) {
            border-left: none;
        }

        .focus-area:nth-child(3),
        .focus-area:nth-child(4) {
            border-top: none;
        }
    }
    

    .r-slider-container {
        --r-slide:1;
        width: 100%;
        max-width: calc(84rem - 80px);
        margin: 80px auto auto auto;
    }

    .r-slider-container .eyebrow {
        margin-top: 40px;
        margin-bottom: 20px;
        color: var(--steel);
    }

    .r-slider-overflow {
        overflow-x: auto;
        scroll-behavior: smooth;
        scroll-snap-type: x mandatory;
        padding-right: 40px;
        cursor: grab;

        /* for mobile */
        -webkit-overflow-scrolling: touch; /* Forces ultra-smooth, momentum-based momentum scrolling on iOS Safari */
        touch-action: pan-x; 
    }

    .r-slider-overflow a,
    .r-slider-overflow .r-slide {
        cursor: pointer;
        user-select: none;
        color: var(--black);
    }

     .r-slider-overflow a::after {
        content: none;
        pointer-events: none;
     }

    .r-slider-overflow a {
        cursor: pointer;
        -webkit-user-drag: none; /* Safari, Chrome, and Modern Edge */
    }

    .r-slider-overflow.dragging,
    .r-slider-overflow.dragging * {
        cursor: grabbing !important; /* !important ensures child links don't steal the pointer back */
    }

    .r-slider-overflow::-webkit-scrollbar {
        display: none; 
    }

    .r-slider-container:has(.r-slider > :nth-child(2)) { --r-slide: 2; }
    .r-slider-container:has(.r-slider > :nth-child(3)) { --r-slide: 3; }
    .r-slider-container:has(.r-slider > :nth-child(4)) { --r-slide: 4; }
    .r-slider-container:has(.r-slider > :nth-child(5)) { --r-slide: 5; }
    .r-slider-container:has(.r-slider > :nth-child(6)) { --r-slide: 6; }
    .r-slider-container:has(.r-slider > :nth-child(7)) { --r-slide: 7; }
    .r-slider-container:has(.r-slider > :nth-child(8)) { --r-slide: 8; }
    .r-slider-container:has(.r-slider > :nth-child(9)) { --r-slide: 9; }
    .r-slider-container:has(.r-slider > :nth-child(10)) { --r-slide: 10; }
    .r-slider-container:has(.r-slider > :nth-child(11)) { --r-slide: 11; }
    .r-slider-container:has(.r-slider > :nth-child(12)) { --r-slide: 12; }
    .r-slider-container:has(.r-slider > :nth-child(13)) { --r-slide: 13; }
    .r-slider-container:has(.r-slider > :nth-child(14)) { --r-slide: 14; }

    .r-slider {
        position: relative;
        display: flex;
        flex-wrap: nowrap;
        gap: 20px;
        z-index: 1;
        width: calc(var(--r-slide) * 33%);
        counter-reset: slide-count;
    }

    .r-slider-container > .eyebrow::before { 
        counter-reset: slide-count calc(var(--r-slide) - 1);
        content: counter(slide-count) " ";
    }

    .r-slider-overflow a, 
    .r-slider-overflow img,
    .r-slide {
        -webkit-user-drag: none !important;
        user-select: none !important;
    }

    .r-slider > .r-slide {
        background-color: var(--steel);
        color: var(--black);
        display: flex;
        position: relative;
        flex: 1;
        min-width: 250px;
        counter-increment: slide-count;
        scroll-snap-align: start; 
        scroll-snap-stop: always;
        border-radius: 2px;
        border: 1px solid var(--black);
        box-shadow: 2px 2px 4px 0 rgba(0, 0, 0, 0.25);

        /*
        background: linear-gradient(45deg, var(--steel), #798f96);
        border-radius: 3px;
        text-shadow: inset #fff;
        border: 1px solid #374449;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -2px 5px rgba(0, 0, 0, 0.15);
        */
    }

    .r-slider .r-slide .r-slide-text {
        padding: 15px 10px 15px 20px;
        flex: 1;
    }

    .r-slider .r-slide .r-slide-text .eyebrow {
        color: var(--black);
        margin: 0 0 2px 0;
        font-size: 12px;
    }

    .r-slider .r-slide .r-slide-text p {
        margin: 0;
        font-size: 18px;
        line-height: 24px;
    }

    .r-slider .r-slide .r-slide-action {
        position: relative;
        outline: solid 1px var(--black);
        height: 100%;
        width: 50px;
    }

    .r-slider > .r-slide .r-slide-action::before {
        content: "\2197\FE0E";
        position: absolute;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 50%;
        width: 100%;
        border-bottom: solid 1px var(--black);
        pointer-events: none;
    }

    .r-slider > .r-slide .r-slide-action::after {
        content: counter(slide-count, decimal-leading-zero);
        position: absolute;
        height: calc(50% - 1px);
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        top: 50%;
        pointer-events: none;
    }

    @media screen and (max-width:1000px) {
         .r-slider-container {
            grid-column: 2 / -1;
        }

        .r-slider .r-slide .r-slide-text p {
            font-size: 16px;
            line-height: 21px;
        }
    }







    .leadership {
        max-width: calc(84rem - 80px);
        margin: auto;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
        grid-template-rows: auto 1fr;
        gap: 20px 40px;
        padding: 0 40px;
    }

     .leadership .eyebrow {
        grid-row: 1;
        color: var(--white);
        grid-column: 1 / 6;
        margin-top: 1.8571em;
        margin-bottom: 0;
        max-width: none;
    }

    .leadership h2 {
        grid-row: 2;
        color: var(--white);
        font-size: 34px;
        line-height: 45px;
        grid-column: 1 / 6;
    }

    .member-blocks {
        grid-column: 1 / -1;
        grid-row: 3;
        margin: auto;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
        grid-template-rows: auto 1fr;
        gap: 20px 40px;
    }

    .member-blocks .member {
        grid-column: span 2;
    }

    .member-blocks .member img {
        aspect-ratio: 5 / 6;
        object-fit: cover;
    }

    .member-blocks .member a {
        color: var(--white);
    }

    .member-blocks .member a::after {
        content: none;
    }


    @media screen and (max-width:1000px) {
        .leadership,
        .member-blocks {
            grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
            gap: 20px;
            padding: 0;   
        }

        .leadership .eyebrow {
            grid-column: 1 / -1;
        }

        .leadership h2 {
            font-size: 24px;
            line-height: 35px;
            grid-column: 1 / -1;
        }

         .member-blocks .member {
            grid-column: span 4;
            grid-row: auto;
        }
    }



.r-cta {
    background-image: url('https://images.ctfassets.net/3nanhbfkr0pc/4WnOOn85IhpB8KTmrJblnM/7aea0451336aca5fc75e9dbc3255bd87/VTRAD_webfeature__1_.jpeg');
    background-size: cover;
    background-position: bottom;
    aspect-ratio: 4 / 3;
    mix-blend-mode: multiply;
    position: relative;
}

.r-cta::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: linear-gradient(var(--black), rgba(0,0,0,0));
    z-index: -1;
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
}

.r-cta-intro {
    grid-row: 1;
    grid-column: 5 / 8;
    margin-bottom: 80px;
}

.r-cta-intro p {
    font-size: 28px;
    line-height: 36px;
    text-indent: 80px;
    color: var(--white);
}

.r-cta-hline {
    border-top: solid 1px rgba(0,0,0,0.5);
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
    border-top: solid 1px rgba(0,0,0,0.5);
    grid-row: 4;
    grid-column: 2 / -1;
    height: 1px;
}

.r-cta-sup-info {
    grid-row: 5;
    color: var(--white);
    grid-column: 7 / -2;
   padding-top: 40px;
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