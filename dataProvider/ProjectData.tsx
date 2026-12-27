"use client";

import { createContext, useContext, ReactNode } from "react";

// ✅ Tip pentru proiect
export type Project = {
  image: string;
  category: string;
  name: string;
  description: string;
  highlights: string[];
  tech: string[];
  live?: string;
  github?: string;
};

// ✅ Datele tale
const projectData: Project[] = [
  {
  image: "/work/stockpilot.png",
  category: "Fintech / Backend Engineering",
  name: "StockPilot — Financial Market Data Infrastructure",

  description:
    "An actively developed fintech backend platform focused on automated financial market data collection, historical price processing, and reliable data pipeline orchestration.",

  highlights: [
    "Designed an asynchronous backend architecture using Python, FastAPI, SQLAlchemy 2.x, and PostgreSQL",

    "Built a persistent import orchestration system managing historical market data imports for up to 500 active financial instruments",

    "Implemented resumable background jobs with database persistence, batch processing, progress tracking, and cursor-based execution",

    "Integrated Twelve Data API with verified instrument mappings and automated historical price retrieval",

    "Developed API credit-budget management, request throttling, and automatic pause/resume mechanisms",

    "Implemented PostgreSQL advisory locks to prevent concurrent orchestration executions",

    "Created automated tests using pytest for services, orchestration, persistence, and API endpoints"
  ],

  tech: [
    "Python 3.12",
    "FastAPI",
    "PostgreSQL 17",
    "SQLAlchemy 2.x",
    "AsyncIO",
    "Twelve Data API",
    "Pytest"
  ]
},
  {
  image: "/work/truckmate.png",
  category: "Mobile / Algorithms",
  name: "TruckMate — Smart Navigation & Route Optimization for Professional Drivers",

  description:
    "A cross-platform mobile application designed for professional truck drivers to discover, organize, and optimize routes between essential points of interest such as truck parking, fuel stations, restaurants, showers, and service locations.",

  highlights: [
    "Developed an interactive map-based mobile application for professional drivers using React Native, Expo, TypeScript, Google Maps, and React Native Maps",

    "Implemented intelligent POI clustering to efficiently display multiple locations while maintaining a clean and responsive map experience",

    "Integrated Google Routes API to calculate real road distances and travel times between points of interest instead of relying on straight-line geographical distances",

    "Built a road-distance matrix system capable of evaluating routes between multiple POIs using real road infrastructure",

    "Implemented route optimization using a TSP-based algorithm to determine an optimized order for visiting multiple points of interest",

    "Added an interactive optimized-route panel displaying the calculated POI sequence and total road distance",

    "Designed reusable map components, interactive markers, cluster navigation, location cards, and modular TypeScript architecture",

    "Refactored the application into reusable components, hooks, algorithms, services, utilities, and data modules to improve scalability and maintainability"
  ],

  tech: [
    "React Native",
    "Expo",
    "TypeScript",
    "Google Maps",
    "Google Routes API",
    "React Native Maps",
    "TSP Route Optimization",
    "Map Clustering"
  ],

  
  github: "https://github.com/mariusherlea/poi-map-mobile-sdk53"
},
 {
image: "/work/storepulse.png",
category: "SaaS",

name: "StorePulse — eCommerce Analytics & Forecasting SaaS",

description:
"A full-stack eCommerce analytics SaaS platform that turns PostgreSQL store data into actionable insights across revenue, orders, customers, products, inventory, and 30-day revenue forecasting.",

highlights: [
"Built a production-style full-stack SaaS platform for monitoring revenue, orders, customers, products, inventory, and average order value",
"Developed database-driven analytics using PostgreSQL and Prisma, with store-based data isolation and relational product/order data",
"Implemented dedicated product analytics pages with revenue, units sold, order performance, inventory, sales trends, and store revenue contribution",
"Built a 30-day revenue forecasting engine using linear regression and interactive forecast visualization",
"Implemented historical performance and trend analysis to surface business insights from real eCommerce data",
"Designed a scalable dashboard architecture using Next.js App Router, Server Components, Route Handlers, and reusable analytics services",
"Implemented secure email/password authentication with Auth.js, protected routes, JWT-based sessions, and typed database access"
],

tech: [
"Next.js 16",
"React 19",
"TypeScript",
"PostgreSQL",
"Prisma 7",
"Auth.js",
"Tailwind CSS",
"Recharts",
"Linear Regression",
"eCommerce Analytics"
],

live: "https://candid-pie-22ddca.netlify.app/",
github: "https://github.com/mariusherlea/ecommerce-analytics-saas"
},

  {
    image: "/work/ecom.png",
    category: "Full-Stack",
    name: "Full-Stack eCommerce Platform",
    description:
      "A modern eCommerce application built with Next.js 15 and Strapi.",
    highlights: [
      "Developed a full eCommerce experience with product pages, cart, and checkout flow",
      "Integrated Stripe for secure payments and handled client-server data interactions",
      "Focused on user experience, state management, and scalable component structure",
    ],
    tech: ["Next.js", "TypeScript", "Strapi", "Stripe", "Tailwind CSS"],
    live: "https://ecommerce-frontend-otpz.vercel.app/",
    github: "https://github.com/mariusherlea/ecommerce-frontend",
  },
  {
    image: "/work/blog.png",
    category: "Full-Stack",
    name: "Blog Platform with SEO & CMS",
    description:
      "A content-driven blog built with Next.js and Strapi.",
    highlights: [
      "Built a content-driven platform with dynamic routing, comments, and pagination",
      "Implemented SEO features including slugs and structured content rendering",
      "Focused on performance, clean UI, and maintainable frontend architecture",
    ],
    tech: ["Next.js", "TypeScript", "Strapi", "REST API"],
    // live: "https://my-blog-frontend-lime.vercel.app/",
    github: "https://github.com/mariusherlea/my-blog-frontend",
  },


];

// ✅ Context tipat corect
const ProjectContext = createContext<Project[] | undefined>(undefined);

// ✅ Provider
export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ProjectContext.Provider value={projectData}>
      {children}
    </ProjectContext.Provider>
  );
};

// ✅ Custom hook SAFE
export const useProjects = () => {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error("useProjects must be used within a ProjectProvider");
  }

  return context;
};