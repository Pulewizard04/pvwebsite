import Link from "next/link";
import { logoVariants } from "@/constants/brand";

export default function Logo({ variant = "white", href = true, className = "h-10 w-auto" }: { variant?: keyof typeof logoVariants; href?: boolean; className?: string }) {
  const mark = <img src={logoVariants[variant]} alt="Pule Visuals" className={className} />;
  return href ? <Link href="/" aria-label="Pule Visuals home">{mark}</Link> : mark;
}
