import Image from "next/image";

// Floating translucent bar: content scrolls underneath it (see .nav in globals.css).
export default function Nav() {
  return (
    <div className="nav">
      <div className="nav-in">
        <a href="#top" aria-label="The Tushar Studio, home">
          <Image src="/img/logo-horizontal.png" width={900} height={250} alt="The Tushar Studio" priority className="logo" />
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#brands">Brands</a>
          <a href="#photocart">Photocart</a>
        </nav>
        <a className="pill" href="#enquire">Enquire</a>
      </div>
    </div>
  );
}
