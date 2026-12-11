import type { GameItem } from "@/components/games/GameItem.vue";

const url = "http://localhost:3000/games/"

//hämta spel
export const getItems = async (): Promise<GameItem[]> => {

    const response = await fetch(url)

    if(!response.ok) {
        throw new Error("Datan kunde inte hämtas");
    }

    const games: GameItem[] = await response.json();

    return games;
}

//skapa spel
export const createGame = async (game: Omit<GameItem, "id">): Promise<GameItem> => {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(game)
    });

    if(!response.ok) {
        throw new Error("Spelet kunde inte skapas");
    }

    return await response.json();
}


//ta bort spel
export const deleteGame = async (id: number): Promise<void> => {
    const response = await fetch(`${url}/${id}`, { method: "DELETE"});

    if(!response.ok) {
        throw new Error("Spelet kunde inte tas bort");
    }
}


