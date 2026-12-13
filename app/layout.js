import './globals.css';
import BigLetters from '../components/BigLetters';
import Cursor from '../components/Cursor';
import TitleSync from '../components/TitleSync';
import { Header, Footer } from '../components/Chrome';
export const metadata = {
  title: 'velto - Web Creative Studio',
  description: 'velto is a creative studio in Kyoto for brand identity, campaigns and web.',
  applicationName: 'velto',
  openGraph: {
    title: 'velto - Web Creative Studio',
    description: 'velto is a creative studio in Kyoto for brand identity, campaigns and web.',
    siteName: 'velto',
    type: 'website',
    locale: 'en_US',
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><link rel="icon" href="./icon.svg" type="image/svg+xml" /></head>
      <body><BigLetters /><Header /><main className="main">{children}</main><Footer /><Cursor /><TitleSync /></body>
    </html>
  );
}
