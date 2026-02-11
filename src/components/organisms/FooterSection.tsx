import React from "react";
import NavLink from "@/components/atoms/NavLink";

const Footer: React.FC = () => {
  // Data link untuk memudahkan mapping
  const footerSections = [
    {
      header: "Company",
      links: ["About", "Careers", "Brand Center"],
    },
    {
      header: "Explore",
      links: ["Services", "Case Studies", "Moments"],
    },
    {
      header: "Support",
      links: ["Help Center", "Terms of Service", "Legal"],
    },
  ];

  return (
    <footer className="bg-neutral-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        {/* Bagian Atas: Logo & Link Columns */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-10 md:gap-0">
          {/* Logo Section (Kiri) */}
          <div className="w-full md:w-1/3">
            <h2 className="text-4xl font-bold tracking-wider">JMK</h2>
          </div>

          {/* Links Section (Kanan/Tengah) */}
          <div className="w-full md:w-2/3 grid grid-cols-3 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="flex flex-col space-y-6">
                <h3 className="text-gray-400 font-medium text-sm">{section.header}</h3>
                <ul className="flex flex-col space-y-4">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      {/* Menggunakan NavLink yang sudah Anda miliki */}
                      <NavLink href={`/${link.toLowerCase().replace(/\s/g, "-")}`}>{link}</NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider / Garis Pemisah */}
        <div className="border-t border-neutral-800 mb-8" />

        {/* Bagian Bawah: Social Media Icons (Kanan) */}
        <div className="flex justify-end gap-6">
          {/* LinkedIn */}
          <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          {/* YouTube */}
          <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="YouTube">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
            </svg>
          </a>

          {/* Instagram */}
          <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
