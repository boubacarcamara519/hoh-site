"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const isEnglish = usePathname().startsWith("/en");

  return (
    <footer className="bg-white border-t mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-slate-600 text-sm">
        © {new Date().getFullYear()} HOH Group —{" "}
        {isEnglish ? "All rights reserved." : "Tous droits réservés."}
      </div>
    </footer>
  );
}









