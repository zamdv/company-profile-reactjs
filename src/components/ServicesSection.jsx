import ServiceCard from "./ServiceCard";

export default function ServicesSection() {
  // Satu sumber data memudahkan daftar layanan ditambah tanpa menggandakan markup kartu.
  const dataLayanan = [
    {
      id: 1,
      title: "Web Development",
      description: "Pengembangan web responsif dan cepat.",
      icon: "💻",
    },
    {
      id: 2,
      title: "Mobile Apps",
      description: "Aplikasi Android dan iOS berkualitas.",
      icon: "📱",
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "Desain antarmuka modern dan intuitif.",
      icon: "🎨",
    },
  ];

  return (
    <section id="services" className="section section-light">
      <h2 className="section-heading">Layanan Kami</h2>
      <p className="section-text">
        Layanan digital TechNova dirancang untuk membantu perusahaan berkembang
        dengan teknologi yang modern dan mudah digunakan.
      </p>
      <div className="grid-3">
        {/* ID stabil mencegah React salah memasangkan kartu saat daftar layanan berubah. */}
        {dataLayanan.map((item) => (
          <ServiceCard
            key={item.id}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </section>
  );
}