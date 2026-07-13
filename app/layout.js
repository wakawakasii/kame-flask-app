export const metadata = {
  title: "亀BTI診断",
  description: "16 TYPES ─ 24 QUESTIONS の亀ちゃん診断",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
