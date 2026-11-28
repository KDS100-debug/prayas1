import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PRAYAS ADHYAYAN CHAKRA',
  description: 'Education, culture, and community learning through PRAYAS.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
