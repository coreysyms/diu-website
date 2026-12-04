<template>

<main id="maincontent" tabindex="-1">
    <header>
        <div class="r-header">
            <div class="text">
                <div class="headings">
                    <p class="mono eyebrow">We Are - The Department of War Innovation Unit</p>
                    <h1>Bridge Program</h1>
                    <p class="i-lead">The Bridge Program is tasked with raising the probability of adoption by deepening transition. DIU's mandate is clear: drive a commercial-first strategy to implement novel approaches the Department demands and focus on delivery. The Bridge Team will facilitate co-use classified facilities nationwide, slash cyber authorization timelines by half, and enable agile, end-to-end capabilities for young companies desperate to demonstrate.</p>
                    <p>Our team is ready to work with you.</p>
                    <p>
                        <nuxt-link to="/work-with-us/company-interest" class="button">Connect with Us</nuxt-link>
                        <nuxt-link to="/work-with-us/open-solicitations" class="button blue">Bridge Pathways</nuxt-link>
                    </p>
                </div>
                <div class="image-container">
                    <img alt="" src="/images/3.0/bridge-program/header.png" />
                </div>
            </div>
        </div>
    </header>

    <section class="r-black">
        <div class="intro-container">
            <h2>How We Operate:</h2>
            <p>Bridge operates as part of the Strategic Initiatives Group (SIG) and uses DIU portfolio companies as a test bed to pilot technology-enabled solutions to the biggest problems facing companies after they are awarded a DOW contract. While the services offered by the Bridge Program are currently offered only to DIU portfolio companies, DIU is working with partners across the Department to ensure that the solutions are scaled and adopted across the enterprise.</p>
        </div>

        <div class="intro-container">
            <h2>The Areas We Focus:</h2>
            <p>The Bridge Program is executing a targeted strategy to eliminate critical bottlenecks—specifically surrounding security clearances, access to classified spaces, technology accreditations, and testing to help non-traditional companies sell and scale commercial solutions within the military.</p>
            <a href="https://s3.us-gov-west-1.amazonaws.com/publicdocs.diu.mil/Memo-Establishing-Bridge.pdf" target="_blank" class="button">Read the Memo (PDF)<span class="sr-only">, opens in a new tab</span></a>
        </div>
            
        <div class="focus-areas-container">
            <div class="focus-area">
                <p><strong>Classified Infrastructure as-a-Service (CIaaS)</strong></p>
                <p><em>Evolve How We Design, Build, Accredit & Operate Classified Sites</em></p>
                <p>Facilitating a co-work model for on-demand classified sites, systems, and services in over a dozen cities across the country</p>
            </div>
            <div class="focus-area">
                <p><strong>Commercial Technology Accreditation</strong></p>
                <p><em>Risk Management Framework support provided to DIU projects for rapid authorizations</em></p>
                <p>Enable a cyber secure accreditation of hardware and software systems within weeks, with max utilization of AI technology</p>
            </div>
            <div class="focus-area">
                <p><strong>Integrated Test Team</strong></p>
                <p><em>Agile testing pipeline that runs developmental and operational test & evaluation concurrently moving critical technologies from prototype to the field with Warfighters in the loop at commercial speed.</em></p>
                <p>Access to iterative test capabilities with the requisite authority to move capabilities into the hands of frontline operators.</p>
            </div>
        </div>
    </section>

    <section class="r-black">
        <div class="leadership">
            <p class="mono eyebrow">The Bridge Program Team</p>
            <h2>Leadership</h2>
            <div class="member-blocks">
                <div class="member">
                    <nuxt-link to="/team/sarah-pearson">
                     <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/sarah-p-headshot.jpeg" />
                    <p><strong>Sarah Pearson</strong><br/>Chief of Strategic Initiatives</p>
                    </nuxt-link>
                </div>
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/hillary-peck.jpeg" />
                    <p><strong>Hillary Peck</strong><br/>Deputy Chief, Strategic Initiatives</p>
                </div>
            </div>
        </div>
    </section>

    <section class="r-cta">
        <div class="r-cta-container">
            <p class="mono eyebrow">Connect with us</p>
            <div class="r-cta-intro">
                <p>The mission is urgent, and we are your pathway. Whether you're a startup with a breakthrough or a warfighter with a gap, let's deliver the overmatch our warriors deserve.</p>
            </div>

            <div class="r-cta-hline"></div>

            <div class="r-cta-action-box">
                <p>Our team is ready to work with you</p>
                <div class="r-cta-action">
                    <p><nuxt-link to="/work-with-us/company-interest">Connect with Us</nuxt-link></p>
                </div>
            </div>

            <div class="r-cta-hline-two"></div>

            <div class="r-cta-sup-info">
                <div class="r-cta-credit mono">DIU in Austin, TX</div>
            </div>
        </div>
    </section>
</main>

</template>


<script setup>
definePageMeta({ layout: 'redux' })

usePageSeo()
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
        margin-bottom: 20px;
        color: var(--white);
    }

     header .r-header .text h1 {
        color: var(--white);
     }

    header .r-header .text .i-lead {
        font-size: 16px;
        line-height: 26px;
        margin-top: 24px;
        text-indent: 100px;
    }

    header .button {
        line-height: 1.6;
        margin-top: 20px;
        display: inline-block;
        padding: 16px 20px;
    }

    header .button.blue {
        background-color: var(--blue);
        color: white;
    }

    header .headings {
        grid-column: 2 / 5;
    }

    header .image-container {
        grid-column: 5 / -1;
    }

    header .image-container img {
        aspect-ratio: 12 / 9;
        object-fit: cover;
        object-position: top;
    }

    @media screen and (max-width:800px) {
         header .image-container {
            grid-row: 1;
            grid-column: 2 / -2;
        }
        
        header .r-header .text .i-lead {
            grid-column: 2 / -2;
            margin-top: 0;
            margin-bottom: 24px;
            text-indent: 0;
        }

        header .headings {
            grid-column: 2 / -2;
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

    .intro-container p {
        grid-row: 2;
        grid-column: 2 / 6;
        color: var(--steel);
    }

    .intro-container .button {
        grid-row: 2;
        grid-column: 6 / -2;
        justify-self: flex-end;
        align-self: start;
        display: inline-block;
        margin-right: 0;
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

    @media screen and (max-width:800px) {
        .intro-container h2 {
            max-width: 100%;
            grid-column: 1 / -1;
        }

        .intro-container p {
            max-width: 100%;
            grid-column: 1 / -1;
        }

        .intro-container .button {
            grid-row: 3;
            grid-column: 1 / -1;
            margin-right: auto;
            margin-bottom: 20px;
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
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
        grid-template-rows: auto 1fr;
        gap: 0px;
        padding: 0 40px;
    }

    .focus-area {
        grid-column: span 2;
        align-content: start;
        justify-content: center;
        padding: 40px;
        color: var(--steel);
        border-top: solid 1px var(--steel);
        border-bottom: solid 1px var(--steel);
        font-size: 15px;
    }

    .focus-area strong {
        display: block;
        margin-bottom: 14px;
    }

    .focus-area:nth-child(2),
    .focus-area:nth-child(3),
    .focus-area:nth-child(4) {
        border-left: solid 1px var(--steel);
    }


    @media screen and (max-width:800px) {
       .focus-area {
            grid-column: span 8;
       }

       .focus-area:nth-child(2),
       .focus-area:nth-child(3),
       .focus-area:nth-child(4) {
            border-left: none;
            border-top: none;
        }

        .focus-area:nth-child(3),
        .focus-area:nth-child(4) {
            border-top: none;
        }
    }



    .teams {
        max-width: calc(84rem - 80px);
        margin: auto;
        display: grid;
        grid-template-columns: 40px 1fr 1fr 1fr 1fr 1fr 1fr 40px;
        grid-template-rows: auto 1fr;
        gap: 20px 40px;
        padding: 0 40px;
    }

    .teams h4 {
        grid-row: 1;
        color: var(--white);
        font-size: 34px;
        line-height: 45px;
        grid-column: 1 / 6;
    }
    
    .teams h5 {
        color: var(--white);
        grid-column: 2 / 6;
    }

     .teams p {
        grid-column: 2 / 8;
     }



    @media screen and (max-width:600px) {
        .teams h5 {
            grid-column: 1 / -1;
        }

        .teams p {
            grid-column: 1 / -1;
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
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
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
    background-image: url('/images/3.0/bridge-program/cta.jpeg');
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
    background: linear-gradient(var(--black), rgba(0,0,0,0.25));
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