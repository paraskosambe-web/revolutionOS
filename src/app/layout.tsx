import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'RevolutionOS — Make room for what matters', description: 'A thoughtful habit tracker for your next adventure.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
