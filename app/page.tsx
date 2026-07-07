import Hero from "@/app/components/Hero";
import Stats from "@/app/components/Stats";
import About from "@/app/components/About";
import ValueChain from "@/app/components/ValueChain";
import Products from "@/app/components/Products";
import WhyChooseUs from "@/app/components/WhyChooseUs";
import Accreditations from "@/app/components/Accreditations";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <ValueChain />
      <Products />
      <WhyChooseUs />
      <Accreditations />
    </>
  );
}
