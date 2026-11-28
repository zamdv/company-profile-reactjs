
import { motion } from "framer-motion";
import imgAndi from "../assets/team-member-1.svg";
import imgSiti from "../assets/team-member-2.svg";
import imgBudi from "../assets/team-member-3.svg";

// Data anggota dipisahkan dari markup agar profil dapat dirender dengan pola yang sama.
const teamMembers = [
  { name: "Andi Wijaya", role: "CEO", img: imgAndi },
  { name: "Siti Rahma", role: "CTO", img: imgSiti },
  { name: "Budi Santoso", role: "CMO", img: imgBudi },
];

export default function Team() {
  return (
    <section id="team" className="section section-light">
      <h3 className="section-heading">Tim Kami</h3>

      <div className="grid-3">
        {
          // CAREFUL: indeks menentukan jeda animasi; gunakan ID stabil sebagai key jika daftar berubah.
          teamMembers.map((member, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="section-card team-card"
            >
              <img src={member.img} alt={member.name} loading="lazy" />
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </motion.article>
          ))
        }
      </div>
    </section>
  );
}
