import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MobileMenu } from "./mobile-menu";

const navigation = [
  ["/services", "Services"], ["/how-it-works", "How it works"], ["/guides", "Guides"], ["/about", "About"],
] as const;

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="PropExit home">
      <span className="wordmark-icon" aria-hidden="true">
        <Image src="/propexit-brand.webp" width={64} height={64} alt="" unoptimized />
      </span>
      <span>Prop<span className="wordmark-exit">Exit</span></span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}
        </nav>
        <Link href="/consultation" className="button button--nav">Request a consultation <ArrowUpRight size={16} /></Link>
        <MobileMenu navigation={navigation} />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div><Wordmark /><p>Your Property. Your Next Move.</p></div>
          <nav aria-label="Footer navigation">
            <Link href="/services">Services</Link><Link href="/guides">Guides</Link>
            <Link href="/faq">FAQ</Link><Link href="/privacy">Privacy</Link><Link href="/staff">Staff workspace</Link>
          </nav>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} PropExit</span><span>Dubai, United Arab Emirates</span></div>
      </div>
    </footer>
  );
}
