export const metadata = {
  title: "nickshirman",
  description: "portfolio links",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
