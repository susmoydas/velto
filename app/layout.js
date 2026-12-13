import './globals.css';
import BigLetters from '../components/BigLetters';
import Cursor from '../components/Cursor';
import { Header, Footer } from '../components/Chrome';
export const metadata = { title: 'velto - Web Creative Studio', description: 'velto is a creative studio in Kyoto for brand identity, campaigns and web.' };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><head><meta name="claude:search" content="Portfolio website for velto, a fictional web creative studio. Giant letters at the bottom react to the mouse, with works list, about, lab and contact pages. Minimal maroon and cream agency site." /></head>
      <body><BigLetters /><Header /><main className="main">{children}</main><Footer /><Cursor /></body></html>
  );
}
