<script setup lang="ts">
    import { ref } from "vue";
    import type { GameItem } from "./GameItem.vue";

    //formulärdata
    const title = ref("The Sims 3");
    const genre = ref("Simulator");
    const releaseYear = ref<number>(2009);
    const played = ref(false);
    const completed = ref(false);

    //definiera emits
    const emit = defineEmits<{(e: "create-game", game: Omit<GameItem, "id">): void}>()

    //hämta värden från formuläret
    const submitForm = () => {
        const newItem = {
            title: title.value,
            genre: genre.value,
            releaseYear: releaseYear.value,
            played: played.value,
            completed: completed.value
        }

        emit("create-game", newItem)

        //töm formulär
        title.value = "";
        genre.value = "";
        releaseYear.value = 2026;
        played.value = false;
        completed.value = false;

    }

    
</script>


<template>
    <form @submit.prevent="submitForm">
        <!--title-->
        <label class="form-label" for="title">Title</label>
        <input v-model="title" type="text" id="title" required>

        <!--genre-->
        <label class="form-label" for="genre">Genre</label>
        <input v-model="genre" type="text" id="genre" required>

        <!--releaseYear-->
        <label class="form-label" for="releaseYear">Utgivningsår</label>
        <input v-model.number="releaseYear" type="number" id="releaseYear" required>

        <!--played-->
        <p class="form-label">Har du spelat spelet?</p>
        <label class="form-radio-label" for="playedNo">Nej</label>
        <input v-model="played" type="radio" id="playedNo" :value="false" required>

        <label class="form-radio-label" for="playedYes">Ja</label>
        <input v-model="played" type="radio" id="playedYes" :value="true" required>

        <!--completed-->
        <p class="form-label">Har du klarat av spelet?</p>
        <label class="form-radio-label" for="completedNo">Nej</label>
        <input v-model="completed" type="radio" id="completedNo" :value="false" required>

        <label class="form-radio-label" for="completedYes">Ja</label>
        <input v-model="completed" type="radio" id="completedYes" :value="true" required>

        <button type="submit">Lägg till</button>

    </form>
</template>


<style scoped>

</style>