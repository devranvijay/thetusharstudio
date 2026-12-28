import Image from "next/image";
import CountUp from "./CountUp";
import Enquiry from "./Enquiry";
import FloatingActions from "./FloatingActions";
import Hero from "./Hero";
import Motion from "./Motion";
import Nav from "./Nav";
import Work from "./Work";
import { ADDRESS, EMAIL, FAQ, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, SERVICE_ROWS, waLink } from "./data";

const BRAND_QUOTE = waLink("Hi Tushar Studio, I'd like a quote for a brand or hotel shoot.");
const GIFTS = waLink("Hi Tushar Studio, I'd like to order a Photocart personalised gift.");

const delay = (i: number) => ({ ["--i" as string]: i });

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <FloatingActions />
      <Hero />

      <main>
        <section className="section wrap" aria-label="The studio in numbers">
          <div className="tiles">
            <div className="tile" data-r>
              <strong><CountUp from={1900} to={1984} /></strong>
              <span>A legacy photo studio in Ghatkopar West, Mumbai</span>
            </div>
            <div className="tile" data-r style={delay(1)}>
              <strong><CountUp to={4.8} decimals={1} /></strong>
              <span>Rated on Google from 157 reviews, 145 of them five-star</span>
            </div>
            <div className="tile" data-r style={delay(2)}>
              <strong>Mumbai</strong>
              <span>Shooting across Mumbai, Pan India and internationally</span>
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap head">
            <h2 id="work-title" data-r>Wedding and portrait photography.</h2>
            <p className="sub" data-r style={delay(1)}>
              Weddings, pre-weddings, maternity, baby and family portraits from our studio in Ghatkopar, Mumbai.
              Choose a story.
            </p>
          </div>
          <Work />
        </section>

        <section className="section wrap" id="services" aria-labelledby="services-title">
          <div className="head">
            <h2 id="services-title" data-r>Photography services in Ghatkopar.</h2>
            <p className="sub" data-r style={delay(1)}>
              From weddings and brand reels to visa photos and framing at the studio counter.
            </p>
          </div>
          <div className="panel" data-r>
            {SERVICE_ROWS.map((r) => (
              <div className="row" key={r.name}>
                <h3>{r.name}</h3>
                <p>{r.detail}</p>
                <p>{r.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section wrap" id="brands" aria-labelledby="brands-title">
          <div className="feature" data-r>
            <div className="feature-copy">
              <h2 id="brands-title">Brand and hotel photography.</h2>
              <p>
                Stills, reels and short-form content for hotels, restaurants and brands in Mumbai that need a
                portfolio guests believe. We plan the brief with you, shoot on site, and deliver files ready for
                Instagram, your website and print.
              </p>
              <p>A brief, a shoot day, delivery. Tell us what you are selling and where it will be seen.</p>
              <div className="cta">
                <a className="btn" href={BRAND_QUOTE} target="_blank" rel="noopener noreferrer">Request a quote</a>
              </div>
            </div>
            <div className="feature-img">
              <Image
                src="/img/set.jpg"
                alt="Photographers and studio lights on a darkened set during a shoot by The Tushar Studio"
                fill
                sizes="(max-width: 900px) 92vw, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </section>

        <section className="section wrap" id="photocart" aria-labelledby="photocart-title">
          <div className="light" data-r>
            <p className="kicker">Photocart gifts</p>
            <p className="price" role="img" aria-label="From 149 rupees">₹149</p>
            <h2 id="photocart-title">Personalised gifts in Mumbai.</h2>
            <p className="sub">
              Photocart phone covers from ₹149, frames and personalised gifts made from your photographs. Same
              day, all over Mumbai.
            </p>
            <div className="cta">
              <a className="btn" href={GIFTS} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
            </div>
          </div>
        </section>

        <section className="section wrap" id="legacy" aria-labelledby="legacy-title">
          <div className="head">
            <h2 id="legacy-title" data-r>Making pictures in Ghatkopar since 1984.</h2>
            <p className="sub" data-r style={delay(1)}>
              A look behind the scenes on set, and the kind of family portrait the studio makes.
            </p>
          </div>
          <div className="pair">
            <figure data-parallax="36">
              <Image
                src="/img/set.jpg"
                width={1080}
                height={810}
                alt="Photographers and lights on a darkened film set"
                sizes="(max-width: 760px) 92vw, 46vw"
              />
              <figcaption>On set</figcaption>
            </figure>
            <figure data-parallax="-36">
              <Image
                src="/img/family.jpg"
                width={888}
                height={664}
                alt="Studio family portrait of a grandfather holding his granddaughter by The Tushar Studio"
                sizes="(max-width: 760px) 92vw, 46vw"
              />
              <figcaption>Family portrait</figcaption>
            </figure>
          </div>
        </section>

        <section className="section wrap" aria-labelledby="reviews-title">
          <div className="statement-card" data-r>
            <h2 id="reviews-title" className="big">Professional editing.{" "}<br />Photo quality.</h2>
            <p className="sub">The themes mentioned most across 157 Google reviews of The Tushar Studio.</p>
            <a className="link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Read the Google reviews</a>
          </div>
        </section>

        <section className="section wrap" id="faq" aria-labelledby="faq-title">
          <div className="head">
            <h2 id="faq-title" data-r>Questions, answered.</h2>
            <p className="sub" data-r style={delay(1)}>Hours, location, bookings and what we shoot.</p>
          </div>
          <div className="faq" data-r>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section wrap" id="enquire" aria-labelledby="enquire-title">
          <div className="head">
            <h2 id="enquire-title" data-r>Book a shoot or ask a question.</h2>
            <p className="sub" data-r style={delay(1)}>Pick a service and we will open WhatsApp with your message ready.</p>
          </div>
          <div className="enquiry" data-r>
            <Enquiry />
          </div>
        </section>

        <section className="section wrap contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="kicker" data-r>Visit the studio in Ghatkopar West</h2>
          <a className="mail" href={`mailto:${EMAIL}`} data-r style={delay(1)}>{EMAIL}</a>
          <address className="sub" data-r style={delay(2)}>
            {ADDRESS.street}, {ADDRESS.city} {ADDRESS.postalCode}
            <br />
            {ADDRESS.landmark} · Open every day, 10 AM to 9 PM
            <br />
            <a href="tel:+919702000084">{PHONE_DISPLAY}</a> ·{" "}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Get directions</a> ·{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          </address>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="cols">
            <div>
              <p>The Tushar Studio</p>
              <address>
                {ADDRESS.street}, {ADDRESS.city} {ADDRESS.postalCode}
              </address>
            </div>
            <div>
              <p>Hours</p>
              <p>Every day, 10 AM to 9 PM</p>
            </div>
            <div>
              <p>Contact</p>
              <p><a href="tel:+919702000084">{PHONE_DISPLAY}</a></p>
              <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </div>
            <nav aria-label="Footer">
              <p>Explore</p>
              <ul>
                <li><a href="#work">Wedding and portrait photography</a></li>
                <li><a href="#services">Photography services</a></li>
                <li><a href="#brands">Brand and hotel photography</a></li>
                <li><a href="#photocart">Photocart personalised gifts</a></li>
                <li><a href="#faq">Questions</a></li>
              </ul>
            </nav>
          </div>
          <p className="credits">
            © 1984 to 2026 The Tushar Studio, Ghatkopar West, Mumbai. Demo for review: all photographs belong to
            the studio and show its clients. The logo is a concept, not yet approved.
          </p>
        </div>
      </footer>
    </>
  );
}
