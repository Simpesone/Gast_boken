import { Post } from "./Interface.js";
import { loadPost, savePost } from "./storage.js";


//posts = inläggen 
export const posts: Post[] = [];

//validering av inlägg
function postValidation(name: string, message: string) {
     if (name.trim() === "") {
        return "Name cannot be empty";
     }
     if (name.trim().length > 35) {
        return "Name cannot exceed 35 characters";
     }
     if (message.trim() === ""){
        return"Message must contain characters";
     }
     if (message && message.trim().length >400){
        return "Please use the maximum of 400 characters";
     }
}
//lägg till inlägg, localestring i date för att få datorns tidszon 
export function addPost(name:string, message:string): Post | string{
    const validationError = postValidation(name,message);

    if (validationError === null){
      console.log(validationError)
      return "Error";
    }
    const post:Post ={
      id:crypto.randomUUID(),
      name:name.trim(),
      message:message.trim(),
      createdAt:new Date().toLocaleString()
    };

    posts.push(post);

    console.log(`posted ${post.name + post.message}`)
    return post;
   
}
//
function getPosts(): Post[]{
    return posts;
}
// identifiera inlägg
export function getPostById(id:string): Post | undefined{
   return posts.find((post)=>post.id === id)
}
// tag bort inlägg
export function removePost(id: string): void {
    const index = posts.findIndex(
        (post) => post.id === id
    );

    if (index === -1) {
        console.log("no post to delete");
        return;
    }

    const removedPost = posts[index];

    posts.splice(index, 1);

    //savePost();

    console.log(`Task removed: ${removedPost.name}`);
}