import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PublicMenu } from "./mobile-menu";
import { catalogue } from "@/lib/service-catalogue";

function Navigation({ mobile = false }) {
  return (
    <PublicMenu mobile={mobile}>
      <details className="service-menu">
        <summary>Services</summary>
        <div className="service-options">
          <a href="/services">All services</a>
          {catalogue.map(group => (
            <details key={group.id}>
              <summary>{group.label}</summary>
              {group.items.map(item => <a key={item.id} href={item.href}>{item.label}</a>)}
            </details>
          ))}
        </div>
      </details>
      <Link href="/how-it-works">How it works</Link>
      <Link href="/guides">Guides</Link>
      <Link href="/about">About</Link>
      {mobile && <Link href="/consultation">Request a consultation</Link>}
    </PublicMenu>
  );
}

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
        <Navigation />
        <Link href="/consultation" className="button button--nav">Request a consultation <ArrowUpRight size={16} /></Link>
        <Navigation mobile />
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
