import { useState } from "react";
import { motion } from "framer-motion";
import contactIllustration from "../assets/contact-illustration.svg";

export default function ContactForm() {
  // State ini juga dipakai untuk menampilkan nama dan email pada konfirmasi setelah submit.
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    pesan: "",
  });
  // Status terpisah menentukan apakah form atau feedback konfirmasi yang ditampilkan.
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Nama tiap kontrol menjadi kunci state agar satu handler dapat memperbarui semua field.
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    // Cegah reload browser supaya submit dan feedback tetap dikelola React.
    e.preventDefault();

    // Jangan konfirmasi penerimaan jika data yang dibutuhkan belum lengkap.
    if (formData.nama && formData.email && formData.pesan) {
      // Status sukses ini hanya feedback lokal; belum ada pengiriman ke backend.
      setSubmitted(true);
    } else {
      alert("Mohon isi semua kolom!");
    }
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-heading">Hubungi Kami</h2>

      <div className="contact-wrapper">
        {/* Ilustrasi muncul saat terlihat, tanpa mengulang animasi ketika pengguna scroll kembali. */}
        <motion.div
          className="contact-illustration"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            className="illustration-svg"
            src={contactIllustration}
            alt="Ilustrasi kontak TechNova"
          />
        </motion.div>

        <div className="contact-card section-card">
          {/* Simpan data pada state agar konfirmasi bisa memakai nama dan email yang sama. */}
          {submitted ? (
            <div className="contact-success">
              <h4>Terima kasih, {formData.nama}!</h4>
              <p>
                Pesan Anda telah kami terima. Kami akan menghubungi ke{" "}
                {formData.email}.
              </p>
            </div>
          ) : (
            // Setiap kontrol memakai name sebagai kunci state melalui handleChange.
            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="contact-label">
                Nama Lengkap
                <input
                  className="contact-input"
                  type="text"
                  name="nama"
                  placeholder="Nama Lengkap"
                  value={formData.nama}
                  onChange={handleChange}
                />
              </label>

              <label className="contact-label">
                Email Perusahaan
                <input
                  className="contact-input"
                  type="email"
                  name="email"
                  placeholder="Email Perusahaan"
                  value={formData.email}
                  onChange={handleChange}
                />
              </label>

              <label className="contact-label">
                Pesan Konsultasi
                <textarea
                  className="contact-textarea"
                  name="pesan"
                  placeholder="Pesan Konsultasi"
                  value={formData.pesan}
                  onChange={handleChange}
                />
              </label>

              <button className="contact-button" type="submit">
                Kirim Pesan
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}