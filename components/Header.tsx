
import Link from "next/link";
import { Gamepad2 } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/discover" className="brand">
          <span className="brand-mark">
            i<span>360</span>
          </span>
          <span className="brand-name">
            intellia<span>360</span>
          </span>
        </Link>

        <nav className="main-nav">
          <Link href="/discover">Blog</Link>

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
