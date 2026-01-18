"use server";

import { UserT } from "@/app/Types/auth";
import { setAuthCookies, getAuthCookies } from "../lib/AuthLib";


export async function fetchUser({email ,password}: {email: string , password: string}) {
    const params = new URLSearchParams({
        email: email,
        password: password
    });
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/users?${params.toString()}`);
    if(response.status == 200){
        const data = await response.json();
        return data;
    }
    return [];
}


export async function postUser(user: UserT) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/users`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });
     if(response.status == 200){
       const data = await response.json();
       return data;
    }
    return [];
}

export async function setAuthUser(foundUser : UserT){
    await setAuthCookies({name: foundUser.name , email: foundUser.email, phoneNumber: foundUser.phoneNumber, role: foundUser.role});
}

export async function getAuthUser(){
    return await getAuthCookies();
}
