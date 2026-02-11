// atoms/NavLink.tsx
import Link from "next/link"; // Atau library routing yang kamu gunakan
import { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  className?: string; // Menambahkan opsional className
  onClick?: () => void; // Menambahkan opsional onClick
}

export default function NavLink({ href, children, className, onClick }: NavLinkProps) {
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
