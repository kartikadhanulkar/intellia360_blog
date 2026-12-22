
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Gamepad2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/discover" className="brand">
            <Image
              src="/intellia360-logo.jpeg"
              alt="Intellia360"
              width={1344}
              height={756}
              sizes="(max-width: 650px) 107px, 125px"
              className="brand-logo"
            />
          </Link>

          <p>
            Making learning engaging, interactive and meaningful
            for every child.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Explore</h4>
            <Link href="/discover">Blog & Articles</Link>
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
              IntelliaPlay <Gamepad2 size={14} />
            </a>
          </div>

          <div>
            <h4>Learning</h4>
            <Link href="/discover">Learning Guides</Link>
            <Link href="/discover">Parent Insights</Link>
            <a
              href="https://intellia360.com/thinktales/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ThinkTales
            </a>
            <a
              href="https://intellia360.com/schools"
              target="_blank"
              rel="noopener noreferrer"
            >
              Schools
            </a>
          </div>
        </div>

        <div className="footer-cta">
          <h4>Make learning an adventure.</h4>
          <p>Explore new ways to learn, play and grow.</p>
          <a
            href="https://intellia360.com/intelliaplay"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-play-link"
          >
            Explore IntelliaPlay <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Intellia360. All rights reserved.</p>
        <span>Learn • Play • Grow</span>
      </div>
    </footer>
  );
}
