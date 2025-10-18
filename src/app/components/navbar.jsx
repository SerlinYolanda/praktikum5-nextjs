export default function Navbar() {
    return (
      <nav className="bg-green-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Praktikum 5</h1>
          <ul className="flex space-x-6">
            <li><a href="/" className="hover:underline">Beranda</a></li>
            <li><a href="/detail" className="hover:underline">Detail</a></li>
            <li><a href="#" className="hover:underline">Kontak</a></li>
          </ul>
        </div>
      </nav>
    );
  }
  