<template>
    <footer>
       <!--<a name="newsletter" id="newsletter" aria-hidden="true"></a>
        <div class="email-signup">
            <div class="row">
                <div class="text-holder">
                    <h4>Connect with DIU</h4>
                    <p class="white">Have a question? Looking to connect? Reach out to us.</p>
                </div>
                <select id="redirectDropdown" onchange="window.location.href = this.value;">
                    <option value="">Select how to connect…</option>
                    <option value="/defense-innovation-onramp-hub-resource-guide">I'd like to learn how my company can can work with the DOD</option>
                    <option value="/work-with-us/open-solicitations">I'd like to see open solicitations or submit a solution</option>
                    <option value="/newsletter-sign-up">I'd like to receive notifications of DIU's posted solicitations</option>
                    <option value="/newsletter-sign-up">I'd like to receive DIU's newsletter</option>
                    <option value="/careers">I'm interested in DIU career opportunities</option>
                    <option value="/general-inquiry">I work for the DoD or another government organization</option>
                    <option value="/general-inquiry?interest=academia">I'm interested in student/university programming</option>
                    <option value="/work-with-us/company-interest">I'd like to tell DIU about my company or technology</option>
                    <option value="/general-inquiry">I have another question</option>
                </select>
            </div>
        </div>
    -->
    
        <nav>
            <div class="logo"><nuxt-link to="/"><img loading="lazy" src="/images/logo-new.png" alt="DIU logo" style="mix-blend-mode: lighten;" /></nuxt-link></div>
            <ul>
                <li v-for="navitem in nav" v-bind:key="navitem.sys.id">
                    <nuxt-link v-if="navitem.fields.pages && navitem.fields.menuLink" :to="'/' +navitem.fields.menuLink.fields.slug" aria-haspopup="true">{{ navitem.fields.label }}</nuxt-link>
                    <div v-else-if="navitem.fields.pages">{{ navitem.fields.label }}</div>
                    <nuxt-link :to="'/' +navitem.fields.slug">{{ navitem.fields.title }}</nuxt-link>

                    <!-- child menu -->
                    <ul v-if="navitem.fields.pages">
                        <li v-for="childnavitem in navitem.fields.pages" v-bind:key="childnavitem.sys.id">
                            <nuxt-link :to="'/' +childnavitem.fields.slug">{{ childnavitem.fields.title }}</nuxt-link>
                        </li>
                    </ul>
                </li>
                <!--<li><a href="#" onclick="Osano.cm.showDrawer('osano-cm-dom-info-dialog-open')">Cookie Preferences</a></li>-->
            </ul>
            <div class="sign-up-box">
                <div class="social">
                    <a href="https://www.facebook.com/defenseinnovationunitX/" target="_blank" rel="noreferrer" aria-label="Visit us on Facebook"><img src="/images/facebook.png" alt="" /></a>
                    <a href="https://www.linkedin.com/company/diux/" target="_blank" rel="noreferrer" aria-label="Visit us on LinkedIn"><img src="/images/linkedin.png" alt="" /></a>
                    <a href="https://twitter.com/DIU_x" target="_blank" rel="noreferrer" aria-label="Visit us on Twitter"><img src="/images/twitter.png" alt="" /></a>
                    <a href="https://www.youtube.com/c/DefenseInnovationUnit/" target="_blank" rel="noreferrer" aria-label="Visit us on Youtube"><img src="/images/youtube.png" alt="" /></a>
                </div>
                <!--<h5><nuxt-link to="/newsletter-sign-up" class="button">Sign up for our Newsletter</nuxt-link></h5>-->
            </div>

            <div class="dod-dod-seal">
                <img loading="lazy" src="/images/DOD-Seal.png" alt="Seal of the Department of War, United States of America" />
            </div>
            <p style=" color: white; font-size: 0.6rem;"><small></small></p>
        </nav>

        <!-- POP UP!!!
        <div id="annual-report-banner">
            <div class="image-holder"></div>
            <div class="text-holder">
                <h6 class="eyebrow">Breaking</h6>
                <h4>The War Department Overhauls Innovation Ecosystem to Accelerate Technology to the American Warfighter</h4>
                <p><a tabindex="-1" href="https://www.war.gov/News/Releases/Release/Article/4376441/the-war-department-overhauls-innovation-ecosystem-to-accelerate-technology-to-t/" class="button blue" target="_blank" aria-label="Read the story, the War Department overhauls innovation ecosystem to accelerate technology to the american warfighter">Read the Story</a></p>
            </div>
        </div>
     --->
    </footer>
</template>

<script setup>
const site = useSiteData()
const nav = computed(() => site.footerNav.value)
const parentMenuId = ref(0)

function childNavItems(id) {
    return nav.value[id]
}

function removeHost(url) {
    return '/' + url.match(/\/\/[^\/]+\/([^\.]+)/)[1]
}

onMounted(() => {
        //set "we use cookies" cookie
        /*
        function getCookie(name) {
            var v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
            return v ? v[2] : null;
        }

        function setCookie(name, value, days) {
            var d = new Date;
            d.setTime(d.getTime() + 24*60*60*1000*days);
            document.cookie = name + "=" + value + ";path=/;expires=" + d.toGMTString();
        }

        if (!getCookie("diu-cookies-policy")) {
            setCookie("diu-cookies-policy", "true", 60);
            document.getElementById('cookies-banner').style.display = "block";
        }
        
       //just delete the old cookie now since we use Osano
       function getCookie(name) {
            var v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
            return v ? v[2] : null;
        }
        
        function setCookie(name, value, days) {
            var d = new Date;
            d.setTime(d.getTime() + 24*60*60*1000*days);
            document.cookie = name + "=" + '' + ";path=/;expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        }
        
        if (getCookie("diu-cookies-policy")) {
            setCookie("diu-cookies-policy", "true", 60);
        }
        
        //pop up banner
        setTimeout(bannerpop, 2000);
        function bannerpop() {
            document.getElementById("annual-report-banner").style.transform = "translateY(0)";
        }

        setTimeout(bannerleave, 6000);
        function bannerleave() {
            document.getElementById("annual-report-banner").style.transform = "translateY(calc(100% + 4rem))";
        }
        */
        
})
</script>

<style scoped>
.text-holder h4 {
    margin: 0 auto auto 0;
    margin: 10px auto 0 0;
}
.text-holder p {
    color: white;
    margin: 0 auto auto 0;
}

#redirectDropdown { display: inline-block; font-size: 1rem; height: auto; padding: 0.75rem 1rem; margin:auto 0; color:#808080; width: auto; max-width: calc(100vw - 2rem);  box-sizing: border-box; background-color:var(--white); border:solid 1px var(--blue); box-shadow: none; border-radius:0; appearance: none; background-repeat: no-repeat, repeat; background-position: right .7em top 50%, 0 0; background-size: .65em auto, 100%;
                          background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23007CB2%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E'); }

@media screen and (max-width:50rem) {
    .text-holder p {
        color: white;
        margin: 0 auto 16px 0;
    }

    footer .email-signup .row {
        grid-column-gap: 0;
    }
}
</style>

<style scoped>

#annual-report-banner {
    transform:translateY(calc(100% + 4rem));
    transition: all 0.5s ease;
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background-color: white;
    width: 800px;
    box-shadow: 0 0 1rem 0 rgba(0, 0, 0, 0.5);
    z-index: 1000;
    display: flex;
    gap: 40px;
}

#annual-report-banner .image-holder {
    background-image: url(/images/breaking.png);
    background-size: cover;
    z-index: -1;
    flex: 1;
    background-position: center center;
}

#annual-report-banner .text-holder {
    flex:1;
}

#annual-report-banner .text-holder .eyebrow { 
    font-size: 0.8rem; color:#808080;
}

#annual-report-banner .text-holder h4 {
    margin-top: 0;
    margin-bottom: 1rem;
    line-height: 1.2;
}

#annual-report-banner .text-holder p:last-child {
    margin-bottom: 2rem;
}

#annual-report-banner .text-holder .button {
    display: inline-block;
}

@media screen and (max-width:690px) {
    #annual-report-banner {
        flex-wrap: wrap;
        flex-direction: column;
        width: calc(100% - 4rem);
        gap: 0;
        display: block;
    }

    #annual-report-banner .image-holder {
        height: 200px;
    }

     #annual-report-banner .text-holder {
       padding: 2rem;
    }


    footer select {
        width: 240px !important;
    }
}


</style>