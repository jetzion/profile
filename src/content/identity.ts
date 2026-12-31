/**
 * Site identity, navigation, and Twin starters. Client components import from
 * here so the full career content stays out of the browser bundle.
 */
import profile from "./profile.json";
import twinStarters from "./twin-starters.json";

export { twinStarters };

export const site = {
  ...profile,
  name: "Jack Etzion",
  initials: "JE",
  url: "https://profile-je.vercel.app",
  resumeHref: "/resume",
  resumeFile: "/Jack-Etzion-v25p.pdf",
  photo: "/Jack.png",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/journey", label: "Journey" },
  { href: "/projects", label: "Projects" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/twin", label: "Twin" },
  { href: "/fit", label: "Role fit" },
];
