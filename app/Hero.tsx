import Image from "next/image";
import HeroFx from "./HeroFx";
import { waLink } from "./data";

const HELLO = waLink("Hi Tushar Studio, I found your website and would like to talk about a shoot.");

const FAN = [
  { src: "/img/work/maternity-1.jpg", alt: "An expecting mother in a blue dress on a railway track", r: "-9deg", y: "40px", pos: "50% 30%" },
  { src: "/img/work/prewedding-1.jpg", alt: "A couple in warm light with bokeh behind them", r: "-4.5deg", y: "14px", pos: "50% 30%" },
  { src: "/img/work/weddings-2.jpg", alt: "A bride in a blue and gold saree", r: "0deg", y: "0px", pos: "50% 18%" },
  { src: "/img/work/portraits-1.jpg", alt: "A woman in a grey saree against a red backdrop", r: "4.5deg", y: "14px", pos: "50% 15%" },
  { src: "/img/work/kids-3.jpg", alt: "A baby resting in a woven nest", r: "9deg", y: "40px", pos: "50% 40%" },
] as const;

const WORDS = ["Visual", "stories", "since", "1984."] as const;

export default function Hero() {
  return (
    <header className="hero" id="top">
      <HeroFx />
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-bg" />
        <div className="hero-orb" />
        <div className="hero-spot" />
      </div>

      <div className="wrap hero-main">
        <h1 className="kinetic" data-r>
          {WORDS.map((w, i) => (
            <span key={w}>
              <span className="w" style={{ ["--k" as string]: i }}>
                <span className={w === "1984." ? "gold" : undefined}>{w}</span>
              </span>
              {i === 1 ? <br /> : " "}
            </span>
          ))}
        </h1>
        <p className="lede" data-r style={{ ["--i" as string]: 3 }}>
          Wedding, pre-wedding, maternity and family photographers in Ghatkopar, Mumbai. Reels for brands and
          hotels, visa photos and Photocart gifts.
        </p>
        <div className="cta" data-r style={{ ["--i" as string]: 4 }}>
          <a className="btn" href={HELLO} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          <a className="link" href="#work">See our work</a>
        </div>
      </div>

      <div className="fan" aria-label="Photographs from the studio">
        {FAN.map((f, i) => (
          <a
            key={f.src}
            href="#work"
            tabIndex={i === 0 || i === 4 ? -1 : 0}
            style={{ ["--r" as string]: f.r, ["--y" as string]: f.y, ["--k" as string]: i }}
          >
            <Image src={f.src} alt={f.alt} fill priority sizes="(max-width: 760px) 34vw, 16vw" style={{ objectFit: "cover", objectPosition: f.pos }} />
          </a>
        ))}
      </div>
    </header>
  );
}
