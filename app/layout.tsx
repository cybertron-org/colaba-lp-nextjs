import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import localFont from "next/font/local";
// Bootstrap is used for its grid (container / row / col) only; everything else is plain CSS.
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const calSans = localFont({
  src: "./fonts/CalSans-SemiBold.woff2",
  weight: "600",
  variable: "--font-cal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Colaba | The book you keep promising yourself, finally written",
  description:
    "Colaba pairs you with Cleo, an AI interviewer who asks the right questions, remembers every answer and turns what you say into polished book chapters, in your own voice.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b1813",
};

/* Motion is opt-in: content is only hidden for an entrance when this script ran and the visitor
   allows motion. If the page never finishes wiring up, the timer puts everything back. */
const motionScript = `(function(){var d=document.documentElement;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){d.classList.add('anim');
window.__failsafe=setTimeout(function(){d.classList.remove('anim');},5000);}})();`;

/* Runs after the page markup exists: two frames later the hero makes its entrance,
   without waiting for React to load. */
const entranceScript = `requestAnimationFrame(function(){requestAnimationFrame(function(){
var d=document.documentElement;if(d.classList.contains('anim'))d.classList.add('loaded');});});`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${calSans.variable}`}
      // Smooth scroll stays for in-page links, but a new page opens at the top straight away
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body>
          before React loads; this keeps that from being reported as a hydration error. */}
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {children}
        <script dangerouslySetInnerHTML={{ __html: entranceScript }} />
      </body>
    </html>
  );
}
