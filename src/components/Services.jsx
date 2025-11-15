"use client";

import StickyServiceCard from "./Servicecard";
import image1 from "../assets/ss-1.webp";
import image2 from "../assets/ss-2.webp";
import image3 from "../assets/ss-3.webp";
import image4 from "../assets/ss-4.webp";
import image5 from "../assets/ss-5.webp";
import image6 from "../assets/ss-6.webp";
import image7 from "../assets/ss-1.webp";


const services = [
  {
    title: "Search & Growth Strategy",
    description:
      "Our search strategy team are your growth partners—navigating the digital landscape of today and tomorrow. And every Rise at Seven client gets one!",
    keyfeatures: [
      "Strategy",
      "Search strategy",
      "Brand and creative strategy"
    ],
    image: image1,
  },

  {
    title: "Organic Social & Content",
    description:
      "Driving demand or discovery on social through social-first campaigns, and strategies to put you IN social not just ON social—with social search execution driving visibility.",
    keyfeatures: [
      "Social campaigns",
      "Social search",
      "UGC content creation",
      "Social management"
    ],
    image: image2,
  },

  {
    title: "Onsite SEO",
    description:
      "Building an onsite foundation and experience that ranks, converts and drives mentions and visibility in AI/LLMs.",
    keyfeatures: [
      "Technical SEO",
      "Migrations",
      "Onsite content",
      "Audits",
      "SEO consultancy"
    ],
    image: image3,
  },

  {
    title: "Digital PR",
    description:
      "Driving organic growth using both digital and traditional PR tactics—pushing users down the funnel to conversion. A global team covering UK, US, Germany, France, Netherlands, Italy, Spain and AUS markets.",
    keyfeatures: [
      "PR campaigns",
      "Data studies",
      "Rise Live Reactive PR",
      "Press office",
      "Commentary"
    ],
    image: image4,
  },

  {
    title: "Content Experience",
    description:
      "Search experience optimisation is now everywhere; we create, distribute and optimise content across channels to drive demand and discovery of category leaders.",
    keyfeatures: [
      "Copywriting",
      "Content production",
      "UGC",
      "Content distribution"
    ],
    image: image5,
  },

  {
    title: "Data & Insights",
    description:
      "Specialists in data reporting and performance tracking across organic channels. We use data and insight to inform everything we do.",
    keyfeatures: [
      "Data",
      "Reporting",
      "Insights",
      "AI audits",
      "SEO insight"
    ],
    image: image6,
  },

  {
    title: "Social Video SEO",
    description:
      "Rise at Seven’s TikTok & YouTube SEO services drive rankings in-platform and steal visibility in Google’s SERPs—from video packs to AI Overviews.",
    keyfeatures: [
      "Social search",
      "Social SEO",
      "Offsite SEO"
    ],
    image: image7,
  }
];


export default function Services() {
  return (
    <div className="">
      {services.map((service, i) => (
        <StickyServiceCard key={i} service={service} />
      ))}
    </div>
  );
}



