import { useEffect, useMemo, useState } from "react";
import Hero from "../components/home/Hero";
import Welcome from "../components/home/Welcome";
import Stats from "../components/home/Stats";
import AboutUs from "../components/home/AboutUs";
import Conferences from "../components/home/Conferences";
import SustainableConferences from "../components/home/SustainableConferences";
import TestimonialsCarousel from "../components/home/TestimonialsCarousel";

/**
 * IMPORTANT:
 * - ENDPOINT is used for API calls (/api)
 * - API is used to prefix image paths (no /api)
 */
const API = "https://admin.theproxima.org";       // for images (/uploads/..)
const ENDPOINT = `${API}/api`;             // for JSON: GET /api/home

// helper: prefix `${API}` for relative paths; keep http(s) as-is
const withBase = (src) => {
  if (!src) return "";
  if (/^https?:\/\//i.test(src)) return src;
  // normalize both "/uploads/.." and "uploads/.."
  return src.startsWith("/") ? `${API}${src}` : `${API}/${src}`;
};

// --- Default (fallback) content: identical to your current UI ---
const DEFAULTS = {
  hero: {
    images: [
      "https://picsum.photos/id/1015/1600/800",
      "https://picsum.photos/id/1016/1600/800",
      "https://picsum.photos/id/1018/1600/800",
    ],
    heading: "THE PROXIMA",
    subheading:
      "A global platform for scientific and technological innovation.  \nJoin world changers, researchers, and industry leaders at our  \ninternational conferences across Europe, Asia-Pacific, and America.",
    buttonText: "Explore Conferences",
  },
  welcome: {
    heading: "Welcome to Proxima",
    content:
      "Proxima creates forums for sharing best practices and exchanging ideas; it contributes to the growth of professional skills in an educational and academic environment. Developed by academics for academics, we provide professional academic event organization, collaboration opportunities, and world-class networking.\n\nTrusted by researchers, professors, and institutions worldwide, our goal is to empower scientific communities with high-quality knowledge-sharing platforms.",
    cards: [
      { iconKey: "badge",     title: "True Exchange of Knowledge",         desc: "Professional event planning with networking & cultural experiences." },
      { iconKey: "briefcase", title: "Professional Conference Organizer",  desc: "Organizing high-quality conferences, workshops, and academic events." },
      { iconKey: "book",      title: "Publishing Opportunities",           desc: "Partnering with publishers to bring scholars’ work to a wider audience." },
      { iconKey: "globe",     title: "Worldwide Platform",                 desc: "A global platform for academics to share and showcase research." },
    ],
  },
  stats: [
    { label: "Success Conferences", value: 124, suffix: "+" },
    { label: "Committee Members", value: 200, suffix: "+" },
    { label: "All Participants", value: 5000, suffix: "+" },
    { label: "Host Countries", value: 19, suffix: "+" },
  ],
  about: [
    {
      iconKey: "briefcase",
      heading: "HOW DO WE OPERATE",
      content:
        "We create platforms for two- or three-day conferences, summits, virtual, and hybrid meetings where academia and industry connect. Through interactive features such as panel discussions, networking sessions, luncheons, and dinners, participants are able to form collaborations and business relations that foster both technical knowledge and operational excellence.",
    },
    {
      iconKey: "users",
      heading: "PASSIONATE ABOUT OUR SERVICES",
      content:
        "Our attendees are carefully selected to ensure only experts and decision makers meet and exchange ideas. We strive to create summits for world changers, providing an environment for knowledge growth and secure networking. Our services combine pride, passion, and critical advice to keep your best interests in mind while maintaining scientific quality and transparency.",
    },
    {
      iconKey: "leaf",
      heading: "SUSTAINABLE CONFERENCES",
      content:
        "The Proxima Group is committed to sustainable events and works with global associations to achieve sustainability goals. Through our Corporate Social Responsibility initiatives, we aim to positively impact society and the world, ensuring that our conferences are meaningful, impactful, and future-focused.",
    },
  ],
  conferences: [
    {
      title: "Global Science Summit",
      img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      text:
        "An international gathering of researchers and innovators across life sciences, fostering collaboration and groundbreaking discoveries...",
      link: "https://example.com/science-summit",
    },
    {
      title: "Medical Innovations Forum",
      img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/DNA_icon.png",
      text:
        "Bringing together healthcare professionals and pharmaceutical experts to explore the latest advancements in medical technology and patient care...",
      link: "https://example.com/medical-forum",
    },
    {
      title: "PharmaTech Expo",
      img: "https://upload.wikimedia.org/wikipedia/commons/2/20/Android_robot.svg",
      text:
        "A hub for pharmaceutical leaders, biotech companies, and researchers, focusing on sustainable solutions and cutting-edge pharma technologies...",
      link: "https://example.com/pharma-expo",
    },
    {
      title: "Sustainable Futures Conference",
      img: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Leaf_icon_02.svg",
      text:
        "Dedicated to global sustainability goals, this conference connects scientists, policymakers, and industries to tackle climate and energy challenges...",
      link: "https://example.com/sustainability",
    },
  ],
  sustainableConferences: {
    content:
      "The Proxima group is committed to sustainable events, working with global associations to achieve their sustainability goals. As a worldwide company, we strive to give back by creating meaningful conferences that positively impact society and the planet.\n\nOur Corporate Social Responsibility ensures that every event is future-focused, eco-friendly, and leaves a lasting impact on both the scientific community and the world.",
    image: "https://picsum.photos/id/1040/600/400",
    imageAlt: "Sustainable Conferences",
  },
  testimonials: [
    {
      name: "Dr. Emily Carter",
      affiliation: "Harvard University",
      comment:
        "Proxima’s conference was a turning point in my research journey. The networking opportunities and exposure were phenomenal.",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Prof. Rajesh Kumar",
      affiliation: "IIT Delhi",
      comment:
        "The hybrid format was seamless. I could engage with international scholars while presenting my work effectively.",
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sarah Thompson",
      affiliation: "University of Oxford",
      comment:
        "A very well-organized event. The sessions were highly engaging, and I loved the diversity of topics covered.",
      photo: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "Dr. Luca Bianchi",
      affiliation: "University of Milan",
      comment:
        "One of the most impactful academic gatherings I’ve attended. Great speakers and interactive sessions!",
      photo: "https://randomuser.me/api/portraits/men/12.jpg",
    },
  ],
};

// helpers for safe values
const arrOrDefault = (maybeArr, defArr) =>
  Array.isArray(maybeArr) && maybeArr.length ? maybeArr : defArr;

const textOrDefault = (val, defVal) =>
  typeof val === "string" && val.trim().length ? val : defVal;

const numberOrDefault = (val, defVal) =>
  typeof val === "number" && !Number.isNaN(val) ? val : defVal;

// normalize the API response to the exact props the components expect
const normalizeHomeFromApi = (api) => {
  // hero images (backend may send [{src, alt}] or strings)
  const heroImagesFromApi = Array.isArray(api?.hero?.images)
    ? api.hero.images
        .map((i) => (typeof i === "string" ? i : i?.src))
        .filter(Boolean)
        .map(withBase)
    : [];

  return {
    hero: {
      images: arrOrDefault(heroImagesFromApi, DEFAULTS.hero.images),
      heading: textOrDefault(api?.hero?.heading, DEFAULTS.hero.heading),
      subheading: textOrDefault(api?.hero?.subheading, DEFAULTS.hero.subheading),
      buttonText: textOrDefault(api?.hero?.buttonText, DEFAULTS.hero.buttonText),
    },
    welcome: {
      heading: textOrDefault(api?.welcome?.heading, DEFAULTS.welcome.heading),
      content: textOrDefault(api?.welcome?.content, DEFAULTS.welcome.content),
      cards: arrOrDefault(api?.welcome?.cards, DEFAULTS.welcome.cards).map((c, idx) => ({
        image: withBase(c?.image || ""),
        iconKey:
          c?.iconKey ||
          DEFAULTS.welcome.cards[idx % DEFAULTS.welcome.cards.length]?.iconKey ||
          "badge",
        title: textOrDefault(
          c?.title,
          DEFAULTS.welcome.cards[idx % DEFAULTS.welcome.cards.length]?.title || ""
        ),
        desc: textOrDefault(
          c?.desc,
          DEFAULTS.welcome.cards[idx % DEFAULTS.welcome.cards.length]?.desc || ""
        ),
      })),
    },
    stats: arrOrDefault(api?.stats, DEFAULTS.stats).map((s, idx) => ({
      label: textOrDefault(s?.label, DEFAULTS.stats[idx % DEFAULTS.stats.length].label),
      value: numberOrDefault(s?.value, DEFAULTS.stats[idx % DEFAULTS.stats.length].value),
      suffix: textOrDefault(s?.suffix, DEFAULTS.stats[idx % DEFAULTS.stats.length].suffix),
    })),
    about: arrOrDefault(api?.about, DEFAULTS.about).map((b, idx) => ({
      image: withBase(b?.image || ""),
      iconKey:
        b?.iconKey ||
        DEFAULTS.about[idx % DEFAULTS.about.length]?.iconKey ||
        "briefcase",
      heading: textOrDefault(
        b?.heading,
        DEFAULTS.about[idx % DEFAULTS.about.length].heading
      ),
      content: textOrDefault(
        b?.content,
        DEFAULTS.about[idx % DEFAULTS.about.length].content
      ),
    })),
    conferences: arrOrDefault(api?.conferences, DEFAULTS.conferences).map((c, idx) => ({
      title: textOrDefault(
        c?.title,
        DEFAULTS.conferences[idx % DEFAULTS.conferences.length].title
      ),
      img: withBase(c?.img || DEFAULTS.conferences[idx % DEFAULTS.conferences.length].img),
      text: textOrDefault(
        c?.text,
        DEFAULTS.conferences[idx % DEFAULTS.conferences.length].text
      ),
      link: textOrDefault(
        c?.link,
        DEFAULTS.conferences[idx % DEFAULTS.conferences.length].link
      ),
    })),
    sustainableConferences: {
      content: textOrDefault(
        api?.sustainableConferences?.content,
        DEFAULTS.sustainableConferences.content
      ),
      image: withBase(
        api?.sustainableConferences?.image || DEFAULTS.sustainableConferences.image
      ),
      imageAlt: textOrDefault(
        api?.sustainableConferences?.imageAlt,
        DEFAULTS.sustainableConferences.imageAlt
      ),
    },
    testimonials: arrOrDefault(api?.testimonials, DEFAULTS.testimonials).map((t, idx) => ({
      name: textOrDefault(
        t?.name,
        DEFAULTS.testimonials[idx % DEFAULTS.testimonials.length].name
      ),
      affiliation: textOrDefault(
        t?.affiliation,
        DEFAULTS.testimonials[idx % DEFAULTS.testimonials.length].affiliation
      ),
      comment: textOrDefault(
        t?.comment,
        DEFAULTS.testimonials[idx % DEFAULTS.testimonials.length].comment
      ),
      photo: withBase(
        t?.photo || DEFAULTS.testimonials[idx % DEFAULTS.testimonials.length].photo
      ),
    })),
  };
};

const Home = () => {
  const [data, setData] = useState(() => DEFAULTS);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch(`${ENDPOINT}/home`);
        if (!res.ok) throw new Error("Failed");
        const json = await res.json();
        if (!mounted) return;
        setData(normalizeHomeFromApi(json));
      } catch {
        // keep DEFAULTS
      }
    })();
    return () => { mounted = false; };
  }, []);

  const heroProps = useMemo(() => data.hero, [data]);
  const welcomeProps = useMemo(() => data.welcome, [data]);
  const statsProps = useMemo(() => data.stats, [data]);
  const aboutProps = useMemo(() => data.about, [data]);
  const confProps = useMemo(() => data.conferences, [data]);
  const sustainProps = useMemo(() => data.sustainableConferences, [data]);
  const testiProps = useMemo(() => data.testimonials, [data]);

  return (
    <>
      <Hero {...heroProps} />
      <Welcome {...welcomeProps} />
      <Stats items={statsProps} />
      <AboutUs items={aboutProps} />
      <Conferences items={confProps} />
      <SustainableConferences {...sustainProps} />
      <TestimonialsCarousel items={testiProps} />
    </>
  );
};

export default Home;
