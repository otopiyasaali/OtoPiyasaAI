import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CarValuationForm from "./components/CarValuationForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <CarValuationForm />
    </main>
  );
}
