import Header from "./components/Header";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Protagonist from "./components/Protagonist";
import Modules from "./components/Modules";
import Ritual from "./components/Ritual";
import Transformation from "./components/Transformation";
import Vision from "./components/Vision";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <Protagonist />
        <Modules />
        <Ritual />
        <Transformation />
        <Vision />
      </main>
      <Footer />
    </>
  );
}
