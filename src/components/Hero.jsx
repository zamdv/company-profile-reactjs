import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Jeda bertahap menjaga fokus dari judul, ke penjelasan, lalu ke ajakan bertindak. */}
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Solusi Digital Terdepan untuk Bisnis Anda
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        Kami membantu transformasi digital perusahaan Anda dengan teknologi modern.
      </motion.p>
      <motion.a
        className="hero-button"
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        Pelajari Lebih Lanjut
      </motion.a>
    </section>
  );
}