import { addPost,posts } from "./post";
//queryselectors
const form =document.querySelector<HTMLFormElement>("#guestbook-form");

const nameInput = document.querySelector<HTMLInputElement>("#name");

const messageInput = document.querySelector<HTMLInputElement>("#message");

const formError = document.querySelector<HTMLParagraphElement>("#form-error");

const entryList = document.querySelector<HTMLLIElement>("#entry-list");

const emptyState = document.querySelector<HTMLParagraphElement>("#empty-state");

const entryCount = document.querySelector<HTMLSpanElement>("#entry-count");

if(!form || !nameInput || !messageInput || !formError || !entryList || !emptyState || !entryCount){
    throw new Error("error")
}

function renderPosts(): void {
    entryList.replaceChildren();
    entryCount.textContent = `${posts.length}`;
    emptyState.hidden = posts.length > 0;

    for(const post of posts){
        const entry = document.createElement("li");
        entry.className ="entry";
    }
    

}

//error