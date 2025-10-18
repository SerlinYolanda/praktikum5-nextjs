"use client";
import Image from "next/image";

export default function DendengDetail() {
  return (
    <div className="container mx-auto px-4 py-8 text-white">
      <h1 className="text-3xl font-bold mb-4 text-green-400">
        Dendeng Balado — Pedas Menggugah Selera
      </h1>

      <div className="w-full h-80 relative mb-6 rounded-lg overflow-hidden shadow-lg">
        <Image
          src="https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80"
          alt="Dendeng Balado"
          fill
          className="object-cover"
          priority
        />
      </div>

      <p className="text-gray-300 leading-relaxed mb-4">
        Dendeng Balado merupakan olahan daging sapi yang digoreng kering kemudian
        disiram sambal cabai merah khas Minangkabau. Rasanya pedas, gurih, dan
        sedikit manis, menjadikannya favorit banyak orang.
      </p>

      <p className="text-gray-300 leading-relaxed">
        Hidangan ini sering menjadi lauk utama dalam nasi padang dan cocok disantap
        dengan sayur nangka muda dan sambal ijo.
      </p>
    </div>
  );
}
