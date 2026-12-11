<script setup lang="ts">

</script>


<template>
    <div class="hero-image">
        <picture>
            <source srcset="/src/assets/images/pc.avif">
            <source srcset="/src/assets/images/pc.webp">
            <img src="/src/assets/images/pc.jpg" alt="speldator">
        </picture>
    </div>

    <main>
        <h1>Fritidsintresse</h1>

        <p>
            Fritidsintresset som jag kommer presentera här är mitt intresse för datorspel. Även om det är mysigt att sitta i soffan med en kontroll föredrar 
            jag att använda den stationära datorn, med en bön till en gud jag inte tror på att den ska hålla i flera år till under den här tiden där delar till en ny
            har gått upp sanslöst mycket i pris.
        </p>
        <p>
            Jag använder främst applikationen Steam men även EAs egna applikation, främst för alla mina olika spel inom The Sims-serien. The Sims var mer eller mindre 
            det enda jag spelade till jag började speltvecklingsutbildningen efter gymnasiet. Där introducerades jag till andra spel inom genrer som RPG, peka/klicka och FPS shooters som Overwatch. 
            Äver åren har lugnare genres, som cozy games, tagit större och större plats inom intresset, även om RPG:n fortfarande har en stabil plats i min samling.
        </p>    
    </main>
</template>

<style scoped>
    .hero-image {
        width: 100%;
        height: 35vw;
        max-height: 500px;
        min-height: 250px;
    }

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
    }

    main {
        display: flex;
        flex-direction: column;
        justify-content: center;
        margin-top: 2em;
        margin-right: auto;
        margin-left: auto;
        width: 70%;
    }

    main h1 {
        margin-bottom: 0.3em;
        text-align: center;
        letter-spacing: 1px;
    }

    main p {
        margin-top: 1em;
    }

    @media (min-width:1024px) {

        main {
            margin-top: 3em;;
            width: 40%;
        }
    }
</style>