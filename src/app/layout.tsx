import type { Metadata } from 'next';
import '../index.css';

export const metadata: Metadata = {
  title: 'Ecclesia Church Management System',
  description: 'Diocesan administration, analytics, and stewardship workspace.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
