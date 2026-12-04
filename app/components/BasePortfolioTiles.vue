<template>
    <div class="tech-areas-container">
        
        <nuxt-link to="/autonomous-warfare" class="o-container btn-metal-silver">
            <img src="/images/3.0/home/auto-warfare.png" srcset="/images/3.0/home/auto-warfare.png 2x" alt="Quadcopter drone hovering above a field at sunset" />
            <h3 class="r-large">Autonomous Warfare</h3>
            <p>Overwhelming the adversary with unmanned mass.</p>
        </nuxt-link>

        <nuxt-link to="/kill-web" class="o-container btn-metal-silver">
            <img src="/images/3.0/home/kill-web.jpg" srcset="/images/3.0/home/kill-web.jpg 2x" alt="Underside of a delta-wing aircraft flying through clouds" />
            <h3 class="r-large">Kill Web</h3>
            <p>Out-sensing and out-targeting the adversary through AI-integrated space architecture.</p>
        </nuxt-link>

        <nuxt-link to="/10x" class="o-container btn-metal-silver">
            <img src="/images/3.0/home/x10.jpg" srcset="/images/3.0/home/x10.jpg 2x" alt="Factory floor assembling missiles with workers and robotic arms" />
            <h3 class="r-large">10x</h3>
            <p>Speed and radical cost reduction fielding solutions 10x faster and 10x cheaper.</p>
        </nuxt-link>

        <nuxt-link to="/super-intelligence" class="o-container crosscutter btn-metal-silver">
            <img src="/images/3.0/home/ai.jpg" srcset="/images/3.0/home/ai.jpg 2x" alt="Briefcase with a tape recorder and documents, overlaid with the words Special Projects: Classified" />
            <div class="text">
                <h3 class="r-large">Super Intelligence/Machine Learning</h3>
                <p>Weaving next gen Super Intelligence solutions into the core of every project.</p>
            </div>
        </nuxt-link>

        <nuxt-link to="/bridge-program" class="o-container crosscutter btn-metal-silver">
            <img src="/images/3.0/home/bridge.jpg" srcset="/images/3.0/home/bridge.jpg 2x" alt="Bridge program seal showing the Golden Gate Bridge" />
            <div class="text">
                <h3 class="r-large">Bridge Program</h3>
                <p>Raising the probability of adoption by deepening transition.</p>
            </div>
        </nuxt-link>

    </div>

</template>

<script setup>

</script>

<style>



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
    #3a474c 0%,
    #2c363a 25%,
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




</style>