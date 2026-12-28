export const PHONE_DISPLAY = "97020 00084";
// ponytail: assumes the studio number is on WhatsApp; confirm with the owner
export const WHATSAPP_NUMBER = "919702000084";
export const EMAIL = "tusharstudio3@gmail.com";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Tushar+Studio+Ghatkopar+West+Mumbai";

export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const SERVICES = [
  "Wedding",
  "Pre-wedding",
  "Maternity or baby",
  "Family portrait",
  "Brand or hotel shoot",
  "New car delivery",
  "Visa photos",
  "Photocart gifts",
] as const;

export const SERVICE_ROWS: { name: string; detail: string; note: string }[] = [
  { name: "Weddings", detail: "Candid and traditional photo and video, albums", note: "Mumbai and Pan India" },
  { name: "Pre-wedding and engagement", detail: "Sunset shoots, Alibaug and beyond", note: "Outdoor" },
  { name: "Maternity, baby and kids", detail: "Soft light, patient hands", note: "Studio or home" },
  { name: "Family and couple portraits", detail: "Framed collages and prints", note: "Studio" },
  { name: "Fashion and model portfolios", detail: "Looks, test shoots, reels", note: "Studio or outdoor" },
  { name: "New car delivery", detail: "Photo and reel of the handover", note: "Ghatkopar, Tilak Nagar, Andheri, Vikhroli" },
  { name: "Visa and passport photos", detail: "Ready at the counter", note: "Walk in, 10 AM to 9 PM" },
  { name: "Photo editing and frames", detail: "Restore, retouch, frame", note: "Studio counter" },
];

export const SITE_NAME = "The Tushar Studio";
// Set NEXT_PUBLIC_SITE_URL at deploy time. Until the studio approves the site,
// indexing stays off; set NEXT_PUBLIC_ALLOW_INDEXING=true at launch.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://thetusharstudio.com").replace(/\/$/, "");
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
export const INSTAGRAM_URL = "https://www.instagram.com/thetusharstudio/";
export const ADDRESS = {
  street: "Vithal Mandir Chowk, Ganesh Maidan Marg, Chirag Nagar, Ghatkopar West",
  city: "Mumbai",
  postalCode: "400086",
  landmark: "Near Jagruti Nagar metro station",
} as const;

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Where is The Tushar Studio?",
    a: "We are at Vithal Mandir Chowk, Ganesh Maidan Marg, Chirag Nagar, Ghatkopar West, Mumbai 400086, near Jagruti Nagar metro station.",
  },
  {
    q: "What are your opening hours?",
    a: "The studio counter is open every day from 10 AM to 9 PM. Hours can differ on holidays, so message us on WhatsApp to confirm.",
  },
  {
    q: "Do you take visa and passport photos?",
    a: "Yes. Visa and passport photos are taken at the studio counter in Ghatkopar West. Walk in during opening hours.",
  },
  {
    q: "Do you photograph weddings outside Mumbai?",
    a: "Yes. We cover weddings, pre-wedding shoots and events in Mumbai, across India and internationally. Tell us the city and date on WhatsApp.",
  },
  {
    q: "What is a new car delivery shoot?",
    a: "A photo and reel of your new car handover at the showroom. We cover Ghatkopar, Tilak Nagar, Andheri and Vikhroli. Message us your delivery date and showroom.",
  },
  {
    q: "What are Photocart gifts?",
    a: "Photocart is the studio's range of personalised gifts: phone covers from ₹149, frames and more, made from your own photographs, with same-day delivery across Mumbai.",
  },
  {
    q: "Do you shoot photos and reels for brands and hotels?",
    a: "Yes. We make stills, reels and short-form content for hotels, restaurants and brands. Request a quote on WhatsApp with what you sell and where it will be seen.",
  },
  {
    q: "How do I book a shoot?",
    a: "Message us on WhatsApp at 97020 00084, call the same number, or use the enquiry form on this page. Share the kind of shoot, the date and the city.",
  },
];

