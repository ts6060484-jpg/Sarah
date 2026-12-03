import BeforeAfter from "./components/BeforeAfter";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Order from "./components/Order";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Process from "./components/Process";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BeforeAfter />
        <Process />
        <Gallery />
        <Pricing />
        <Order />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
