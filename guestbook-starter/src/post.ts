import { Post } from "./Interface";

const posts: Post[] = [];

//validering av inlägg
function postValidation(name: string, message: string) {
     if (name.trim() === "") {
        return "Name cannot be empty";
     }
     if (name.trim().length > 35) {
        return "Name cannot exceed 25 characters";
     }
     if (message.trim() === ""){
        return"Message must contain characters";
     }
     if (message && message.trim().length >400){
        return "Please use the maximum of 400 characters";
     }
}
//lägg till inlägg
function addPost(name:string, message:string){
    
}
