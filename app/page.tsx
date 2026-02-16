import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HorizontalScroll from "@/components/HorizontalScroller";
import Showcase from "@/components/Showcase";
import Spotlight from "@/components/Spotlight";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Showcase />
      <Spotlight />
      <HorizontalScroll /> 
      <Footer />
    </div>
  );
}
