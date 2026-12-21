import Link from "next/link";
export default function NotFound() {
  return <main id="main" className="shell section prose"><h1>Page not found</h1><p>Check the address or return to PropExit.</p><Link className="button button--primary" href="/">Back to home</Link></main>;
}
