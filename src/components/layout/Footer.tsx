"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const isEnglish = usePathname().startsWith("/en");

  return (
    <footer className="bg-white border-t mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-slate-600 text-sm">
        © {new Date().getFullYear()} HOH Group —{" "}
        {isEnglish ? "All rights reserved." : "Tous droits réservés."}
        <a
          href={isEnglish ? "/en/privacy" : "/fr/privacy"}
          className="mt-2 block text-blue-700 underline"
        >
          {isEnglish ? "Privacy policy" : "Politique de confidentialité"}
        </a>
      </div>
    </footer>
  );
}









