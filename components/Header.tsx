
import Link from "next/link";
import Image from "next/image";
import { Gamepad2 } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/discover" className="brand">
          <Image
            src="/intellia360-logo.jpeg"
            alt="Intellia360"
            width={1344}
            height={756}
            priority
            sizes="(max-width: 650px) 107px, 125px"
            className="brand-logo"
          />
        </Link>

        <nav className="main-nav">
          <Link href="/discover">Blog</Link>

          <a
            href="https://intellia360.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Intellia360
          </a>

          <a
            href="https://intellia360.com/intelliaplay"
            target="_blank"
            rel="noopener noreferrer"
          >
            IntelliaPlay <Gamepad2 size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}
