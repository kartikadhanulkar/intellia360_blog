import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Youtube,
} from "lucide-react";

const footerLinks = [
  { label: "Home", href: "https://intellia360.com/" },
  { label: "Math Program", href: "https://intellia360.com/courses" },
  { label: "ThinkTales", href: "https://intellia360.com/thinktales" },
  { label: "IntelliaPlay", href: "https://intellia360.com/intelliaplay" },
  {
    label: "Intellia360 For Schools",
    href: "https://intellia360.com/schools",
  },
  { label: "About Us", href: "https://intellia360.com/#learning" },
  { label: "Contact", href: "https://intellia360.com/support" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Intellia-360/61591746767595/",
    Icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/intellia360?bqrl=MWUya3Q2MmE2dXN6OA==",
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/intellia360/",
    Icon: Linkedin,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Intellia360",
    Icon: Youtube,
  },
];

const legalLinks = [
  { label: "Refund Policy", href: "https://intellia360.com/refund-policy" },
  {
    label: "Terms & Conditions",
    href: "https://intellia360.com/terms-and-conditions",
  },
  {
    label: "Privacy Policy",
    href: "https://intellia360.com/privacy-policy",
  },
  { label: "Support", href: "https://intellia360.com/support" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <a
        className="footer-leaderboard"
        href="https://intellia360.com/student/leaderboard"
        aria-label="Open the Intellia360 leaderboard"
      >
        LEADERBOARD
      </a>

      <div className="footer-logo-wrap">
        <Link
          href="/discover"
          className="footer-main-logo"
          aria-label="Intellia360 Blog home"
        >
          <Image
            src="/images/articles/Logo_intellia360/Intellia360%20logo.jpeg"
            alt="Intellia360"
            width={1344}
            height={756}
            quality={100}
            sizes="94px"
            className="footer-logo-image"
          />
        </Link>
      </div>

      <nav className="footer-nav" aria-label="Footer navigation">
        {footerLinks.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <nav className="footer-social" aria-label="Social media">
        {socialLinks.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon size={15} aria-hidden="true" />
          </a>
        ))}
      </nav>

      <div className="footer-support">
        <h3>Customer Support:</h3>
        <a className="footer-email" href="mailto:admin@intellia360.com">
          <Mail size={13} aria-hidden="true" />
          admin@intellia360.com
        </a>
      </div>

      <div className="footer-address">
        <span>Intellia360</span>
        <span>Pune, Maharashtra, India</span>
      </div>

      <div className="footer-cta">
        <h2>
          Learn Math the
          <br />
          <span>#Intellia360Way</span>
        </h2>
        <div className="footer-cta-box">
          <p>Hurry up!! Limited seats are available</p>
          <a
            className="footer-cta-button"
            href="https://intellia360.com/login"
          >
            Book A Free Math Class
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer-copyright">
        <p>© {new Date().getFullYear()} Intellia360. All rights reserved.</p>
        <nav className="footer-legal-links" aria-label="Legal">
          {legalLinks.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
