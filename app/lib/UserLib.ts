import { UserT } from "@/app/Types/auth";
import { getConection } from "./MongoDB";
import User from "../models/User";

export async function getUsersLib() {
    await getConection();
    const users: UserT[] = await User.find();
    console.log("From ReadUserLib users : ", users);
    return users;
}

export async function getUserLib({email, password} : { email: String | null , password: String |  null}) {
    await getConection();
    const users = await User.findOne({email: email , password: password});
    console.log("From ReadUserLib users : ", users);
    return users;
}

export async function postUserLib(data : UserT) {
    await getConection();
    const user = await User.create(data);
    return user;
}