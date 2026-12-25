import Link from "next/link";
import Image from "next/image";
import { Menu, Search, ShoppingCart } from "lucide-react";

const navigationItems: {
  label: string;
  href: string;
  blog?: boolean;
}[] = [
  { label: "Home", href: "https://intellia360.com/" },
  { label: "Math Program", href: "https://intellia360.com/courses" },
  { label: "ThinkTales", href: "https://intellia360.com/thinktales" },
  { label: "IntelliaPlay", href: "https://intellia360.com/intelliaplay" },
  { label: "Pricing", href: "https://intellia360.com/pricing" },
  { label: "Blog", href: "/", blog: true },
  {
    label: "Intellia360 For Schools",
    href: "https://intellia360.com/schools",
  },
];

function Navigation({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      className={mobile ? "main-nav mobile-nav-links" : "main-nav"}
      aria-label={mobile ? "Mobile navigation" : "Main navigation"}
    >
      {navigationItems.map((item) =>
        item.blog ? (
          <Link
            key={item.label}
            href={item.href}
            className="blog-nav-link"
            aria-current="page"
          >
            {item.label}
          </Link>
        ) : (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        )
      )}
    </nav>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/discover" className="brand" aria-label="Intellia360 Blog home">
          <Image
            src="/images/articles/Logo_intellia360/Intellia360 logo.jpeg"
            alt="Intellia360"
            width={1344}
            height={756}
            quality={100}
            priority
            sizes="(max-width: 650px) 90px, 120px"
            className="brand-logo"
          />
        </Link>

        <Navigation />

        <div className="header-actions">
          <Link
            href="/discover#articles"
            className="header-search"
            aria-label="Search blog articles"
          >
            <Search size={20} />
          </Link>

          <a
            href="https://intellia360.com/cart"
            className="header-cart"
            aria-label="Cart, 0 items"
          >
            <ShoppingCart size={21} />
            <span aria-hidden="true">0</span>
          </a>

          <a className="header-login" href="https://intellia360.com/login">
            Login
          </a>

          <details className="mobile-menu">
            <summary aria-label="Toggle navigation menu">
              <Menu size={22} />
            </summary>
            <Navigation mobile />
          </details>
        </div>
      </div>
    </header>
  );
}
