"use client";
import Link from "next/link";

export function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-2xl font-bold">Marcos Passeio</h1>
      <nav className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/destinos">Destinos</Link>
        <Link href="/portfolio">Portfólio</Link>
        <Link href="/sobre">Sobre</Link>
      </nav>
    </header>
  );
}
