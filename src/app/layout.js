import './globals.css';

export const metadata = {
  title: 'Flower Shop',
  description: 'A beautiful flower shop in San Luis Obispo',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
