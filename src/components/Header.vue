<script setup lang="ts">

</script>


<template>
    <header>
        <p class="logo">LABB 3</p>

        <nav class="main-menu">
            <RouterLink to="/" class="current-page menu-item">Startsida</RouterLink>
            <RouterLink to="/games" class="menu-item">Spelbibliotek</RouterLink>
            <RouterLink to="/info" class="menu-item">Info</RouterLink>
        </nav>
    </header>

</template>

<style scoped>
    header {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding-top: 20px;
        border-bottom: 1px solid black;
        height: 80px;
        align-items: center;
        letter-spacing: 1px;
        
    }

    .logo {
        font-weight: 600;
        font-size: 36px;
    }

    .main-menu {
        /* background-color: aqua; */
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
        margin-top: 0.5em;
        margin-bottom: 1em;
        width: 75%;
        
    }

    .menu-item {
        margin-top: 10px;
        color: black;
        font-weight: 600;
        text-decoration: none;
    }

    .menu-item:hover {
        color: palevioletred;
    }

    .current-page {
        text-decoration: underline;
    }

    @media (min-width:1024px) {

        .main-menu {
            width: 30%;
        }
    }
</style>
