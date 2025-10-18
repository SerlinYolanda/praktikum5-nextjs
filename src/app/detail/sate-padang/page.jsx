"use client";
import Image from "next/image";

export default function SatePadangDetail() {
  return (
    <div className="container mx-auto px-4 py-8 text-white">
      <h1 className="text-3xl font-bold mb-4 text-green-400">
        Sate Padang — Cita Rasa Rempah Kental
      </h1>

      <div className="w-full h-80 relative mb-6 rounded-lg overflow-hidden shadow-lg">
        <Image
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
          alt="Sate Padang"
          fill
          className="object-cover"
          priority
        />
      </div>

      <p className="text-gray-300 leading-relaxed mb-4">
        Sate Padang memiliki keunikan pada kuah kental berwarna kuning yang
        terbuat dari tepung beras, kaldu sapi, dan berbagai rempah. Setiap daerah
        di Sumatera Barat punya versi rasa yang sedikit berbeda, seperti Sate
        Padang Panjang dan Sate Pariaman.
      </p>

      <p className="text-gray-300 leading-relaxed">
        Dagingnya bisa berupa lidah, jantung, atau daging sapi, disajikan dengan
        lontong dan bawang goreng renyah di atasnya.
      </p>
    </div>
  );
}
