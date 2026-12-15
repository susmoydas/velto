import './globals.css';
import BigLetters from '../components/BigLetters';
import Cursor from '../components/Cursor';
import TitleSync from '../components/TitleSync';
import Reveal from '../components/Reveal';
import { Header, Footer } from '../components/Chrome';
export const metadata = {
  keywords: ['creative studio', 'design agency', 'portfolio', 'Kyoto', 'branding'],
  twitter: { card: 'summary_large_image' },
  title: 'velto - Web Creative Studio',
  description: 'velto is a creative studio in Kyoto for brand identity, campaigns and web.',
  applicationName: 'velto',
  openGraph: {
    title: 'velto - Web Creative Studio',
    description: 'velto is a creative studio in Kyoto for brand identity, campaigns and web.',
    siteName: 'velto',
    type: 'website',
    locale: 'en_US',
    images: ['./og.jpg'],
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('velto-pre'))document.documentElement.classList.add('no-pre');sessionStorage.setItem('velto-pre','1')}catch(e){}",
          }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fafafa" />
        <link rel="icon" href="./favicon.ico" sizes="any" />
        <link rel="icon" href="./icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="./apple-touch-icon.png" />
      </head>
      <body>
        <div className="pre" aria-hidden>
          <div className="pre__w">
            {'velto'.split('').map((c, i) => (
              <span key={i} style={{ animationDelay: `${0.15 + i * 0.06}s` }}>
                {c}
              </span>
            ))}
            <i className="hanko">創</i>
          </div>
          <p className="pre__jp">京都 · 創作スタジオ</p>
        </div>
        <BigLetters />
        <Header />
        <main className="main">{children}</main>
        <Footer />
        <Cursor />
        <TitleSync />
        <Reveal />
      </body>
    </html>
  );
}
