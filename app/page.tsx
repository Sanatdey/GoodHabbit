import Image from "next/image";
import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About"
import Feature from "./components/Feature";
import Pricing from "./components/Pricing";
import Team from "./components/Team";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
    <Header />
    <Hero /> 
    <About />
    <Feature />
    <Pricing />
    <Team />
    <Contact />
    <Footer />
    </>
  );
}
