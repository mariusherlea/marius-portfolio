
import Link from "next/link";
import { Button } from "./ui/button";
import { Send, Linkedin, FileText } from "lucide-react";

import {
  RiTodoFill,
  RiArrowDownSLine,
} from "react-icons/ri";

import DevImg from "./DevImg";
import Badge from "./Badge";

import { Special_Elite } from "next/font/google";

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const Hero = () => {
  return (
    <section className="py-12 xl:py-24 h-[84vh] xl:pt-28 bg-hero bg-no-repeat bg-bottom bg-cover dark:bg-none">
      <div className="container mx-auto">
        <div className="flex justify-between gap-x-8">

          {/* TEXT */}
          <div className="flex max-w-[650px] flex-col justify-center mx-auto xl:mx-0 text-center xl:text-left">

            <h1
              className={`${specialElite.className} h1 mb-4 tracking-wide`}
              style={{
                color: "#8CC63F",
                textShadow:
                  "0 0 5px rgba(140, 198, 63, 0.45), 0 0 12px rgba(140, 198, 63, 0.2)",
              }}
            >
              Marius Herlea
            </h1>

            <p className="subtitle max-w-[560px] mx-auto xl:mx-0 mb-4">
              Full-Stack Developer | Next.js · React · TypeScript · Python
            </p>

            <p className="leading-7 text-foreground/80">
              I build scalable web applications, SaaS platforms, and
              fintech backend systems, combining modern frontend
              technologies with robust backend architecture.
              <br /><br />
              Experienced in developing REST APIs, asynchronous
              services, database-driven applications, and automated
              data processing pipelines using PostgreSQL, FastAPI,
              SQLAlchemy, and Strapi.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-col gap-y-3 md:flex-row gap-x-3 mx-auto xl:mx-0 mb-6 mt-6">

              <Link href="/projects">
                <Button className="gap-x-2">
                  View Projects <Send size={18} />
                </Button>
              </Link>

              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary" className="gap-x-2">
                  Download CV
                  <FileText size={18} />
                </Button>
              </a>

              <a
                href="https://www.linkedin.com/in/mariusherlea/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary" className="gap-x-2">
                  LinkedIn
                  <Linkedin size={18} />
                </Button>
              </a>

            </div>
          </div>

          {/* IMAGE */}
          <div className="hidden xl:flex relative">

            <Badge
              containerStyles="absolute top-[80%] -left-[1rem]"
              icon={<RiTodoFill />}
              endCountNum={4}
              badgeText="Featured projects"
            />

            <div className="bg-hero_shape2_light dark:bg-hero_shape2_dark w-[500px] h-[500px] bg-no-repeat absolute -top-1 -right-2"></div>

            <DevImg
              containerStyles="bg-hero_shape w-[510px] h-[462px] bg-no-repeat relative bg-bottom"
              imgSrc="/hero/developer.png"
            />

          </div>
        </div>

        {/* SCROLL ICON */}
        <div className="hidden xl:flex absolute left-2/4 bottom-44 xl:bottom-12 animate-bounce">
          <RiArrowDownSLine className="text-3xl text-primary" />
        </div>

      </div>
    </section>
  );
};

export default Hero;
