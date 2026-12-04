<template>

<main id="maincontent" tabindex="-1">
    <header>
        <div class="r-header">
            <div class="text">
                <p class="mono eyebrow">We Are - The Department of War Innovation Unit</p>
                <h1>Commercial Operations Team</h1>
                <div class="i-lead">
                    <p class="i-lead">DIU's Commercial Operations team serves as a link between the Department of War and our capital, commercial, and academic partners. We work to connect to the best capital allocators, companies, and talent to grow the greater defense industrial base.</p>
                    <p class="i-lead">Much of this starts with our Commercial Solutions Openings and Prize Challenges. These opportunities are open to companies of all sizes, including first-time and nontraditional entrants to the defense marketplace.  For companies under contract, DIU offers a suite of services designed to help reduce some of the compliance, testing, and regulatory burdens that can delay adoption across the DoW.</p>
                </div>
                <div class="image-container">
                    <img alt="" src="/images/3.0/comm-ops-team/header.jpg" />
                </div>
            </div>
        </div>
    </header>

    <section class="r-black">
        <div class="intro-container">
            <h2>The areas we focus on:</h2>
        </div>
            
        <div class="focus-areas-container">
            <div class="focus-area"><strong>Harness Commercial Companies</strong>Ensure DIU projects are built to attract the best defense and non-defense companies in the United States and Globally.</div>
            <div class="focus-area"><strong>Provide Market Intelligence</strong>Maintain relationships to the companies, universities, and capital allocators driving technology aligned to DIU's mission areas.</div>
            <div class="focus-area"><strong>Accelerate Adoption</strong>Build services and maintain services that will enhance DIU portfolio companies' abilities to deliver at speed and scale.</div>
            <div class="focus-area"><strong>Cultivate Talent</strong>Put real-world DoW problems in the hands of the nation's brightest students to attract the best talent to the National Security Innovation Base.</div>
        </div>
    </section>

    <section class="r-black">
        <div class="teams">
            <h2>Our Teams</h2>
            <h3>Commercial Operations Team</h3>
            <p>DIU's Commercial Operations team mobilizes university talent, research, industry, and entrepreneurial capacity against validated national security problems for mission-ready solutions through our commercial engagement experts, our OnRamp Hubs, and Innovation with Academia (IWA) initiative.</p>
            <h3>OnRamp Hubs</h3>
            <p>Our OnRamp Hubs help advance DIU's nationwide effort to catalyze the defense technology ecosystem by providing streamlined local access for funders, founders, and talent to connect with and test capabilities of interest to the DoW. Our Innovation with Academia (IWA) initiative connects real mission demand with students, faculty, researchers, labs, entrepreneurs, and partners, then helps carry the strongest work toward prototypes, transition pathways, and capabilities the DoW can use.</p>
            <h3>Policy Team</h3>
            <p>Our Policy team works closely with department leadership, interagency counterparts, Congress, and our business community to identify the critical friction points and recommend policy and regulatory changes that will enhance our ability to buy, tailor, and field capabilities.</p>
            <h3>Global Partnerships Team</h3>
            <p>Our Global Partnership team works with allies and partners across the globe to maximize strategic value through jointly funded projects, expanding the market for the U.S. defense industrial base, and accessing the most cutting-edge commercial technologies.</p>
        </div>
    </section>


    <section class="r-black">
        <div class="leadership">
            <p class="mono eyebrow">The Commercial Operations Team</p>
            <h2>Leadership</h2>
            <div class="member-blocks">
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/5AFe5EVak60jHN1sU1bynp/f69fbeae86486f92c2f14da98c0376df/Shortal_Matthew2.jpg" />
                    <p><strong>Matthew Shortal</strong><br/>Principal Deputy Director and Chief Commercial Officer</p>
                </div>
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/jessie-g.JPG" />
                    <p><strong>Jesse Gipe</strong><br/>Deputy Director of Commercial Operations</p>
                </div>
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/JeremyHayes.jpg" />
                    <p><strong>Jeremy Hayes</strong><br/>Chief of Policy</p>
                </div>
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/bwilson.jpeg" />
                    <p><strong>Bryan Wilson</strong><br/>Director Global Partnerships</p>
                </div>
                <div class="member">
                    <img alt="" src="https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/kedar.jpeg" />
                    <p><strong>Kedar Pavgi</strong><br/>Deputy Director of Commercial Strategy and Operations</p>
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
                <p>Our team is ready to work with you</p>
                <div class="r-cta-action">
                    <p><nuxt-link to="/work-with-us/open-solicitations">View Open Solicitations</nuxt-link></p>
                </div>
            </div>

            <div class="r-cta-hline-two"></div>

            <div class="r-cta-sup-info">
                <div class="r-cta-credit mono">Students from the 2025 Defense Innovation Summer Fellowship - Commercialization (DISF-C) program</div>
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
        align-content: end;
        margin-bottom: 24px;
        text-indent: 100px;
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
            margin-bottom: 24px;
            text-indent: 0;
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


    @media screen and (max-width:700px) {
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

    .teams h2 {
        grid-row: 1;
        color: var(--white);
        font-size: 34px;
        line-height: 45px;
        grid-column: 1 / 6;
    }
    
    .teams h3 {
        color: var(--white);
        grid-column: 2 / 6;
        font-size: 1.1em;
        line-height: 1.625em;
        margin-top: 1.625em;
        margin-bottom: 0;
    }

     .teams p {
        grid-column: 2 / 8;
     }



    @media screen and (max-width:600px) {
        .teams h3 {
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
    background-image: url('https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/3nanhbfkr0pc/headshots/students.jpg');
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