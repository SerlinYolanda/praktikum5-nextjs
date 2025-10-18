"use client";
import Image from "next/image";

export default function RendangDetail() {
  return (
    <div className="container mx-auto px-4 py-8 text-white">
      <h1 className="text-3xl font-bold mb-4 text-green-400">
        Rendang — Ikon Kuliner Padang
      </h1>

      {/* wadah gambar harus relative + tinggi tetap */}
      <div className="relative w-full h-80 mb-6 rounded-lg overflow-hidden shadow-lg">
        <Image
          src="https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&fit=crop&w=1200&q=80"
          alt="Rendang"
          fill
          className="object-cover"
          priority
        />
      </div>

      <p className="text-gray-300 leading-relaxed mb-4">
        Rendang adalah makanan khas Minangkabau yang mendunia. Proses memasaknya
        lama dan menggunakan rempah-rempah alami serta santan kental yang membuat
        cita rasanya gurih dan pedas.
      </p>
    </div>
  );
}
