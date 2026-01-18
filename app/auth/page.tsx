"use client";


import Login from "@/app/components/Login"
import Register from "@/app/components/Register";
import { useAuth } from "@/app/hooks/useAuth";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function login(){

    
    const{
      formData,
      loginMode,
      changeMode,
      banner,
      dataChangeHandler,
      handleLoginSubmit,
      handleRegisterSubmit
    } = useAuth();
    
    return (
     
      loginMode  ? 
       <>
      <Header />
      <Login  
        changeMode={changeMode}
        formData={formData}
        banner={banner}
        onChange={dataChangeHandler}
        onSubmit={handleLoginSubmit}
      /> 
      <Footer />
      </>
      : 
      <>
      <Header />
      <Register 
        banner={banner}
        changeMode={changeMode}
        formData={formData}
        onChange={dataChangeHandler}
        onSubmit={handleRegisterSubmit}
      />
      <Footer />
      </>
    ); 
};