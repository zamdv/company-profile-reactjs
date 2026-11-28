// Props memungkinkan semua layanan memakai struktur kartu yang sama dengan konten berbeda.
export default function ServiceCard({ title, description, icon }) {
  return (
    <div className="section-card">
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}