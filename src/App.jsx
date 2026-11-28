import Team from "./components/Team";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesSection from "./components/ServicesSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";


// Urutan section membentuk alur halaman dari pengenalan bisnis hingga kontak.
export default function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      {/* Satu landmark main membantu teknologi bantu mengenali konten inti halaman. */}
      <main>
        <Hero />
        <ServicesSection />
        <Team />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}