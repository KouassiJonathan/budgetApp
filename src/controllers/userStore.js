import { create } from "zustand";

export const  userStore = create((set)=>({
    user : null,

    addUser : (newUser)=>set({user : newUser}),

    removeUser : ()=>set({user : null}),
}))