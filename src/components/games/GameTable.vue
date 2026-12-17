<script setup lang="ts">
    import type { GameItem } from '@/components/games/GameItem.vue';
    import { getItems } from '@/services/apiService';

    //defineProps för att ta emot data från annan component
    defineProps<{games: GameItem[]}>()

    //ta bort item vid klick på knapp
    const emit = defineEmits<{(e: "delete-game", id: number): void }>()

    const deleteItem = (id: number): any => {
        emit("delete-game", id);
    }
</script>


<template>
    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Titel</th>
                    <th>Genre</th>
                    <th>Utgivningsår</th>
                    <th>Spelat?</th>
                    <th>Klarat ut det?</th>
                    <th>Ta bort</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="game in games" :key="game.id">
                    <td>{{ game.id }}</td>
                    <td>{{ game.title }}</td>
                    <td>{{ game.genre }}</td>
                    <td>{{ game.releaseYear }}</td>
                    <td>{{ game.played ? "Ja" : "Nej" }}</td>
                    <td>{{ game.completed  ? "Ja" : "Nej" }}</td>
                    <td><button @click="deleteItem(game.id)">Ta bort</button></td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
    .table-container {
        overflow-x: scroll;
    }

    table {
        width: 100%;
        text-align: center;
        border: 1px solid black;
        border-collapse: collapse;
    }

    thead {
        background-color: rgb(109, 67, 206);
        color: white;
    }

    th {
        padding: 8px;
        border: 1px solid black;   
    }

    td {
        padding: 8px;
        border: 1px solid black;
    }

    tr:nth-child(even) {
        background-color: rgb(233, 233, 233);
    }

</style>
