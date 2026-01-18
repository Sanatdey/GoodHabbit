import { UserT } from "@/app/Types/auth";

const CreateEmptyUserData = () => {
    const usd : UserT = {
            name: "",
            email : "" ,
            phoneNumber: "" ,
            password : "" ,
            role: "USER",
            planId : null
        };
    return usd;
};


export function ConvertToUser(user : any){
    const u = CreateEmptyUserData();
    u.name = user.name;
    u.email = user.email;
    u.phoneNumber = user.phoneNumber;
    u.password = user.password;
    u.role =user.role || "USER";
    u.planId = user.planId || null ;
    return u;
}