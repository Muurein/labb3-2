<script setup lang="ts">
    import { ref, onMounted } from "vue";
    import type { GameItem } from "@/components/games/GameItem.vue";
    import { getItems, createItem, deleteItem } from "@/services/apiService";
    import GameTable from "@/components/games/GameTable.vue";
    import GameForm from "@/components/games/GameForm.vue";

    //reaktiv array så Vue kan upptäcka om arrayen förändras och därmed uppdatera gränssnittet
    const games = ref<GameItem[]>([]);

    //hämta spel
    const getGames = async () => {
        try {
            games.value = await getItems();

        } catch(error) {
            console.error("Spelet/Spelen kunde inte hämtas: ", error);
        }
    }

    //skapa spel
    const toCreate = async (game: Omit<GameItem, "id">) => {
        try {
            const newItem = await createItem(game);

            games.value.push(newItem);

        } catch(error) {
            console.error("Spelet kunde inte skapas: ", error);
        }
    }

    //ta bort spel
    const  toDelete = async (id: number) => {
        try {
            await deleteItem(id);
            
            //ta bort spel från listan
            games.value = games.value.filter(game => game.id !== id);
        
        } catch (error) {
            console.error("Spelet kunde inte tas bort: ", error);
        }
    }

    //vid init
    onMounted(() => {
        getGames();
    });
</script>


<template>
    <main>
        <h1>Spelkollektionen</h1>

        <GameTable :games="games" @delete-game="toDelete"/>

        <h2>Lägg till spel</h2>

        <GameForm @create-game="toCreate" />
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
        margin-bottom: 0.8em;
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

