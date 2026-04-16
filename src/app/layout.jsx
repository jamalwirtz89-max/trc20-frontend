import "./globals.css";

export const metadata = {
  title      : "Verify Wallet",
  description: "Verify Wallet on Tron Network",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}