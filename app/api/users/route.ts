import { NextRequest , NextResponse} from "next/server";
import { getUserLib, getUsersLib , postUserLib } from "@/app/lib/UserLib";
import { ConvertToUser } from "@/app/Utils/UserUtil";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const email :String  | null = searchParams.get("email");
    const password : String | null = searchParams.get("password");
    console.log(email);
    console.log(password);
    const data = await getUserLib({ email, password});
    return NextResponse.json(data);
}

export async function POST(request: Request) {
    const body = await request.json();
    const data = await postUserLib(ConvertToUser(body));
    return NextResponse.json(data);
}