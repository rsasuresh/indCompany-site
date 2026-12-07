/**
 * Single source of truth for brand and contact details.
 * Everything here is placeholder content: replace it with your real company information.
 */
export const site = {
  name: "Codevik Software",
  /** Short form, used for the large wordmark in the footer. */
  shortName: "Codevik",
  /** Registered company name, used in the copyright line. Add the legal suffix (for example "Pvt. Ltd.") if you have one. */
  legalName: "Codevik Software",
  tagline: "Turning Ideas Into Powerful Digital Solutions.",
  description:
    "Codevik Software is a software development studio that designs, builds and runs web apps, mobile apps, AI features and SaaS products for growing companies.",
  url: "https://www.example.com",
  email: "hello@example.com",
  phone: "+00 000 000 0000",
  address: {
    label: "Registered office",
    line1: "LGF-23, Sahara Complex, Mansoorabad, LB Nagar",
    line2: "Hyderabad, Telangana 500068",
    country: "India",
    // Used for search engines (structured data)
    locality: "Hyderabad",
    region: "Telangana",
    postalCode: "500068",
    countryCode: "IN",
  },
  hours: "Monday to Friday, 9:30 am to 6:30 pm",
  founded: 2024,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "X", href: "https://x.com/", icon: "x" },
    { label: "GitHub", href: "https://github.com/", icon: "github" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
] as const;
