<script setup lang="ts">
    import { ref, onMounted } from "vue";
    import type { GameItem } from "@/components/games/GameItem.vue";
    import { getItems, deleteGame } from "@/services/apiService";
    import GameTable from "@/components/games/GameTable.vue";

    //reaktiv array så Vue kan upptäcka om arrayen förändras och därmed uppdatera gränssnittet
    const games = ref<GameItem[]>([]);

    //hämta spel
    const getGames = async () => {
        games.value = await getItems();
    }

    //ta bort spel
    const  toDelete = async (id: number) => {
        try {
            await deleteGame(id);
            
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
    </main>
</template>

<style scooped>
    h1 {
        color: blue;
    }
</style>

