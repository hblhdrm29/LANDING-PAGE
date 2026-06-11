export interface NavLink {
  label: string;
  href: string;
}

export interface Commodity {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export const siteData = {
  companyName: "AuraMinerals Group",
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Operations", href: "#operations" },
    { label: "Stats", href: "#stats" },
    { label: "Sustainability", href: "#sustainability" },
    { label: "Contact", href: "#contact" },
  ] as NavLink[],
  hero: {
    headline: "Powering the Future, Responsibly.",
    subheadline: "Global leaders in sustainable resource extraction and critical minerals."
  },
  about: "AuraMinerals Group has been at the forefront of the global mining sector for over 30 years. We combine cutting-edge technology with rigorous safety and environmental standards to supply the resources that build the modern world.",
  operations: [
    {
      id: "nickel",
      name: "Nickel",
      description: "Driving the electric vehicle revolution with high-grade nickel production.",
      icon: "🔋"
    },
    {
      id: "gold",
      name: "Gold",
      description: "Operating tier-1 gold assets with exceptional safety records.",
      icon: "✨"
    },
    {
      id: "copper",
      name: "Copper",
      description: "Supplying the essential conductive material for global electrification.",
      icon: "⚡"
    },
    {
      id: "coal",
      name: "Metallurgical Coal",
      description: "High-quality coal essential for global steel production.",
      icon: "⚒️"
    }
  ] as Commodity[],
  stats: [
    { id: "production", value: "2.5M+", label: "Tons Annual Production" },
    { id: "safety", value: "15M", label: "LTI-Free Hours" },
    { id: "employees", value: "10,000+", label: "Global Employees" },
    { id: "investment", value: "$500M", label: "Green Tech Investment" }
  ] as StatItem[],
  sustainability: {
    title: "Commitment to Tomorrow",
    description: "Our operations are built on the principle of Zero Harm. We are committed to achieving net-zero emissions by 2050, extensive land rehabilitation, and empowering local communities."
  }
};
