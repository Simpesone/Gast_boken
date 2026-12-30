import { addPost,posts } from "./post.js";

//queryselectors
const form =document.querySelector<HTMLFormElement>("#guestbook-form");

const nameInput = document.querySelector<HTMLInputElement>("#name");

const messageInput = document.querySelector<HTMLInputElement>("#message");

const formError = document.querySelector<HTMLParagraphElement>("#form-error");

const entryList = document.querySelector<HTMLUListElement>("#entry-list");

const emptyState = document.querySelector<HTMLParagraphElement>("#empty-state");

const entryCount = document.querySelector<HTMLSpanElement>("#entry-count");

if(!form || !nameInput || !messageInput || !formError || !entryList || !emptyState || !entryCount){
    throw new Error("error")
}

export function renderPosts(): void {
 if (entryList === null || entryCount === null || emptyState === null){
        throw new Error("a messages-list element is missing");
        
    }
    entryList.replaceChildren();
    entryCount.textContent = `${posts.length}`;
    emptyState.hidden = posts.length > 0;
   

    for(const post of posts){
        const entry = document.createElement("li");
        entry.className ="entry";

        const header = document.createElement("div")
        header.className = "entry-header";

        const nameOfPoster = document.createElement("h3")
        nameOfPoster.className = "entry-author";
        nameOfPoster.textContent = post.name;

        const date = document.createElement("time");
        date.className = "entry-date";
        date.textContent = post.createdAt;

        const message = document.createElement("p");
        message.className = "entry-message";
        message.textContent = post.message;

        header.append(nameOfPoster, date);
        entry.append(header,message);
        entryList.append(entry);
    }
  
}
form.addEventListener("submit", (event) =>{
    event.preventDefault();
    formError.textContent ="";
    const result =addPost(nameInput.value, messageInput.value);

    if (typeof result === "string") {
        formError.textContent = result;
        return;
    }
    form.reset();
    renderPosts();
});
renderPosts();
//error

//ordlista
/*
entryList.replaceChildren() = rensar för att inte skapa dubletter
entryCount.textContent = skriva ut något
emptyState.hidden = gömmer text när det finns något i
preventDefault = hindrar browsern att göra saker som den brukar
*/