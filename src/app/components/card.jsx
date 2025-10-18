"use client";
import Image from "next/image";

export default function Card({ title, img, desc }) {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white">
      <div className="w-full h-48 relative">
        <Image
          src={img || "https://picsum.photos/400/200"}
          alt={title}
          fill
          className="object-cover"
          sizes="400px"
          priority
        />
      </div>
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2 text-gray-800">{title}</div>
        <p className="text-gray-700 text-base">{desc}</p>
      </div>
    </div>
  );
}
