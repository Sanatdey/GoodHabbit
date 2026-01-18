

import { cookies } from "next/headers";
import { generateToken, verifyToken } from "../Utils/JWTUtil";
import { ConvertToUser } from "@/app/Utils/UserUtil";
import { UserT } from "../Types/auth";

const COOKIE_NAME = process.env.AUTH_COOKIE_NAME?? "site-cookies";

export async function setAuthCookies(user: any ){
    const token = generateToken(user);
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token,{
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
    });
    console.log("Cookie set : " + COOKIE_NAME)
}

export async function getAuthCookies() {
    const cookieStore = await cookies();
    const token: string = await cookieStore.get(COOKIE_NAME)?.value?? "";
    if (!token) return null;
    try{
        if(token) return ConvertToUser(verifyToken(token)) as UserT;
        return null;
    }catch(e){
        return null;
    }
    
    
}