import Hero from "@/sections/Hero";
import "./globals.css";
import { Header } from "@/components/Header";
import Features from "@/sections/Features";
import Demo from "@/sections/Demo";
import { FrequentlyQuestions } from "@/sections/FrequnlyQestions";
import ContactUs from "@/sections/ContactUs";


export default function Home() {
  return (
    <div >
      <Hero />
      <Features />
      <FrequentlyQuestions />
      <ContactUs />
    </div>
  );
}
