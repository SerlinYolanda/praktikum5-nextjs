import Link from "next/link";
import Card from "./components/card";

export default function Home() {
  return (
    <div className="bg-black min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">Berita Utama</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/detail/rendang">
          <Card
            title="Kuliner Padang – Rendang"
            img="https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&fit=crop&w=400&q=80"
            desc="Rendang, masakan khas Padang yang mendunia karena cita rasa rempahnya."
          />
        </Link>

        <Link href="/detail/sate-padang">
          <Card
            title="Sate Padang – Ikonik di Sumatera Barat"
            img="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
            desc="Sate Padang dengan kuah kental kuning khas dari bumbu rempah."
          />
        </Link>

        <Link href="/detail/dendeng">
          <Card
            title="Dendeng Balado – Pedas Menggugah"
            img="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=400&q=80"
            desc="Dendeng Balado menjadi salah satu hidangan favorit dengan cita rasa pedasnya."
          />
        </Link>
      </div>
    </div>
  );
}
