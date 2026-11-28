import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      {/* Animasi hanya berjalan sekali agar tidak berulang setiap footer masuk viewport. */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        &copy; 2025 MyCompany. All rights reserved.
      </motion.p>
    </footer>
  );
}