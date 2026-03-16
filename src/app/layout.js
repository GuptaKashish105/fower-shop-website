import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Bloom Garden – San Luis Obispo Flower Shop",
  description:
    "Bloom Garden creates handcrafted floral bouquets for gifts, events, and special occasions in San Luis Obispo, California.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <body>
        <nav className="navbar">
          <div className="navContainer">
            <h2>Bloom Garden</h2>

            <div className="navLinks">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        {children}

        <footer className="footer">
          <p>Bloom Garden • San Luis Obispo, CA</p>
        </footer>
      </body> */}
      <body>
        <div className="page">
          <nav className="navbar">
            <div className="navContainer">
              <h2>Bloom Garden</h2>

              <div className="navLinks">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
              </div>
            </div>
          </nav>

          <main className="content">{children}</main>

          <footer className="footer">
            <p>Bloom Garden • San Luis Obispo, CA</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
