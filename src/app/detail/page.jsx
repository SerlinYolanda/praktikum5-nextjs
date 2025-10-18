"use client";
import Link from "next/link";

export default function DetailIndex() {
  return (
    <div className="container mx-auto px-4 py-8 text-white">
      <h1 className="text-3xl font-bold mb-6 text-green-400">
        Daftar Kuliner Padang
      </h1>

      <ul className="space-y-4 text-lg">
        <li>
          🍛 <Link href="/detail/rendang" className="text-green-400 hover:underline">
            Rendang
          </Link>
        </li>
        <li>
          🍢 <Link href="/detail/sate-padang" className="text-green-400 hover:underline">
            Sate Padang
          </Link>
        </li>
        <li>
          🥩 <Link href="/detail/dendeng" className="text-green-400 hover:underline">
            Dendeng Balado
          </Link>
        </li>
      </ul>
    </div>
  );
}
