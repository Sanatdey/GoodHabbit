import { FormData } from "../Types/auth";

const CreateEmptyFromData = () => {
    const formD : FormData = {
            name: "",
            email : "" ,
            phoneNumber: "" ,
            password : ""
        };
    return formD;
};

export { CreateEmptyFromData };