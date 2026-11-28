export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>TechNova</h2>
      {/* Anchor menghubungkan navigasi ke section di halaman yang sama tanpa router. */}
      <ul className="nav-list">
        <li><a className="nav-link" href="#home">Beranda</a></li>
        <li><a className="nav-link" href="#services">Layanan</a></li>
        <li><a className="nav-link" href="#contact">Kontak</a></li>
      </ul>
    </nav>
  );
}