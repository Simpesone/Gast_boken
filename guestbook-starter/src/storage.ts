import { posts } from "./post";
import { Post } from "./Interface";

const STORAGE_KEY = "previous-posts";

export function savePost(): void {
    try {
        const json = JSON.stringify(posts);

        localStorage.setItem(STORAGE_KEY, json);
    } catch (error) {
        console.log("Could not save tasks:", error);
    }
}


export function loadPost(): Post[] {
    try {
        const savedPosts = localStorage.getItem(STORAGE_KEY);

        if (savedPosts === null) {
            return [];
        }

        const parsedPosts: unknown = JSON.parse(savedPosts);

        if (!Array.isArray(parsedPosts)) {
            throw new Error("Stored tasks must be an array");
        }

        return parsedPosts;
        
    } catch (error) {
        console.log("Could not load tasks: ", error);
        return [];
    }
}