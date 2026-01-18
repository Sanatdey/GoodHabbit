import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getAuthUser } from "./app/service/UserService";

export default async function middleware(request: NextRequest){
    const cookieFactory = await cookies();
    const token = cookieFactory.get(process.env.AUTH_COOKIE_NAME?? "default-cookie-name")?.value?? "";
    const { pathname } = request.nextUrl;
    if(!token && !(pathname.startsWith("/auth") || pathname.startsWith("/"))) NextResponse.redirect(new URL("/auth"));
        
    return NextResponse.next();
}