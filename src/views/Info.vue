<script setup lang="ts">

</script>


<template>
    <main>
        <h1>Info</h1>

        <p>
            Det var ganska lätt att komma igång genom att titta på utbildningsmaterialet, speciellt när Vue har sådana likheter med Angular. 
        </p>
        <p>
            Vad har varit svårt? Windows blockerade en Rolldown fil som körs via Vite, om jag förstår det rätt. Efter en hel del felsökning gjorde jag tillslut ett nytt projekt 
            (jag hade inte kommit långt) utanför OneDrive för att se om det skulle lösa problemet då det har hjälpt förr, men problemet följde med. Efter att ha spenderat några timmar till på 
            det och inte kommit närmre en lösning slutade jag uppgivet för dagen. När jag skulle börja felsöka igen dagen efter var problemet borta. Det var väldigt frustrerande 
            då det inte verkar ha uppstått pågrund av något som jag själv skapat och att det fick mig att tappa ett par dagar som hade kunnat användas till att komma längra på uppgiften. 
            Dock är jag naturligtvis glad för att det "löste sig av sig självt".
        </p>
        <p>
            Ananrs har kanske det svåraste varit att på riktigt förstå de nya begreppen som "emit", "props" och "two-way-binding" men det är ju en del av processen och är överkomligt. Lite lustigt kanske,
             men det har också varit svårt att komma ihåg att det ska stå <strong>style scoped</strong> och inte <strong>style <i>scooped</i></strong>.
        </p>
        <p>
            I mångt och mycket ogillar jag att allt (TypeScript, CSS och HTML) är i samma fil. Det är lättare att dela upp dem i egna filer. Dock ser jag absolut fördelarna med att 
            ha allt på samma ställe, speciellt om man jobbar med små projekt så jag kan ändå se mig själv jobba mer med Vue om jag gör just små projekt. 
        </p>

        <h2>Installation</h2>
        <p>
            Jag installerade Vue genom att följa guiden i den officiella dokumentationen där jag följde deras uppsättning via NPM, men jag valde att installera med TypeScript. Därefter 
            valde jag att använda Composition API.
        </p>
    </main>
</template>

<style scoped>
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

    main h2 {
        margin-top: 2.5em;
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

