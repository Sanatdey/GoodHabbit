"use client";

import { UserT } from "@/app/Types/auth";
import { Banner } from "@/app/Types/Props";
import { CreateEmptyFromData } from "@/app/Utils/FormUtil"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchUser, postUser, getAuthUser, setAuthUser} from "../service/UserService";
import { ConvertToUser } from '@/app/Utils/UserUtil';



export function useAuth(){

    const[loginMode, setLoginMode] = useState(true);
    const[users,setUsers] = useState<UserT[]>([]);
    const[user , setUser] = useState<UserT | null>(null);
    const[formData, setFormData] = useState(CreateEmptyFromData);
    const[banner,setBanner] = useState<Banner | null>(null);
    const router = useRouter();

    const changeMode = (e : any) => {
        setLoginMode(e);
        setFormData(CreateEmptyFromData);
        setBanner(null);
    };

    const dataChangeHandler = (data: any) => {
      setFormData((prev) => ({ ...prev , ...data }));;
    }

    const handleLoginSubmit = async () => {
      const foundUser = await fetchUser({email:formData.email,password:formData.password});
      if(foundUser){
        setUser(foundUser as UserT);
        setFormData(CreateEmptyFromData);
        await setAuthUser(foundUser);
        setBanner({
          type : "success",
          msg : "Logged in Successfully! Redirecting ..."
        });
        console.log("Logged in User : ", foundUser.email);
      }else{
        setBanner({
          type : "error",
          msg : "Invalid username or password!"
        });
        console.log("Error : ", formData);
      };
    };

    const handleRegisterSubmit = async () => {
      const newUser : UserT =  ConvertToUser(formData);
      const updatedUsers = await postUser(newUser);
      setUsers(updatedUsers.data);
      setFormData(CreateEmptyFromData);
      setBanner({
        type : "success",
        msg : "You have Registered Successfully!"
      });
      setTimeout(() => {
        setBanner(null);
      }, 10000);

    }

    useEffect(() => {
      if (user) {
        console.log("User updated:", user);
        setTimeout(() => {
          setBanner(null);
          router.push("/dashboard");
          console.log("Logged in User from useState : ", user.email);
        }, 5000);
        
      }
    }, [user]);

    return {
        loginMode,
        formData,
        user,
        users,
        banner,
        changeMode,
        dataChangeHandler,
        handleLoginSubmit,
        handleRegisterSubmit
    };

};