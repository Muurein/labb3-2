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
            <div class="form-div-flexbox">
            <label class="form-label" for="title">Title</label>
            <input v-model="title" type="text" id="title" required>
        </div>

        <!--genre-->
        <div class="form-div-flexbox">
            <label class="form-label" for="genre">Genre</label>
            <input v-model="genre" type="text" id="genre" required>
        </div>

        <!--releaseYear-->
        <div class="form-div-flexbox">
            <label class="form-label" for="releaseYear">Utgivningsår</label>
            <input v-model.number="releaseYear" type="number" id="releaseYear" required>
        </div>

        <!--played-->
        <div>
            <div class="form-radio-div">
                <p class="form-label">Har du spelat spelet?</p>
                <label class="form-radio-label" for="playedNo">Nej</label>
                <input v-model="played" type="radio" id="playedNo" :value="false" required>
            </div>
            <div class="form-radio-div">
                <label class="form-radio-label" for="playedYes">Ja</label>
                <input v-model="played" type="radio" id="playedYes" :value="true" required>
            </div>
        </div>

        <!--completed-->
        <div>
            <div class="form-radio-div">
                <p class="form-label">Har du klarat av spelet?</p>
                <label class="form-radio-label" for="completedNo">Nej</label>
                <input v-model="completed" type="radio" id="completedNo" :value="false" required>
            </div>
            <div>
                <label class="form-radio-label" for="completedYes">Ja</label>
                <input v-model="completed" type="radio" id="completedYes" :value="true" required>
            </div>
        </div>

        <div class="form-div-flexbox">
            <button class="form-button" type="submit">Lägg till</button>
        </div>

    </form>
</template>


<style scoped>
    form {
        display: flex;
        flex-direction: column;
        width: 70%;
        
    }

    form div {
        margin-top: 1.5em;
    }


    .form-div-flexbox {
        display: flex;
        flex-direction: column;
    }

    .form-label {
        margin-bottom: 0.3em;
        font-weight: 600;
    }

    .form-radio-div {
        margin-top: 0.5em;
    }

    .form-button {
        padding: 4px;
        width: 90px;
    }

    @media (min-width:1024px) {

        form {
            width: 40%;
            
        }
    }
</style>