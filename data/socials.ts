import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa";
import { SiBehance, SiFacebook, SiFigma, SiInstagram, SiWhatsapp } from "react-icons/si";

export type SocialProfile = { name: string; href: string; Icon: IconType };

// Add the profile URLs here when ready. Empty links render as inactive cards.
export const socialProfiles: SocialProfile[] = [
  { name: "Facebook", href: "", Icon: SiFacebook },
  { name: "Instagram", href: "", Icon: SiInstagram },
  { name: "Behance", href: "", Icon: SiBehance },
  { name: "Figma", href: "", Icon: SiFigma },
  { name: "WhatsApp", href: "", Icon: SiWhatsapp },
  { name: "LinkedIn", href: "", Icon: FaLinkedin },
];
