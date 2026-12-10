import { createRouter, createWebHistory } from "vue-router"
import Frontpage from "./views/Frontpage.vue"
import Games from "./views/Games.vue"
import Info from "./views/Info.vue"

const routes = [
    {
        path: "/",
        component: Frontpage
    },
    {
        path: "/games",
        component: Games
    },
    {
        path: "/info",
        component: Info
    }
]

const router = createRouter({ history: createWebHistory(), routes });

export default router;