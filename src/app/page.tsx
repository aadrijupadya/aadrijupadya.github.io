import Image from "next/image";
import Link from "next/link";
import profilePhoto from "@/assets/photos/prof_full_body.jpg";
import { DotField } from "@/components/DotField";
import { HeroGreeting } from "@/components/HeroGreeting";
import { SocialIcons } from "@/components/SocialIcons";

/** Home page: introduction, fitted to one screen on desktop. */
export default function HomePage() {
  return (
    <main>
      <section className="relative isolate flex min-h-[calc(100dvh-4rem)] flex-col overflow-hidden lg:[@media(min-height:640px)]:h-[calc(100dvh-4rem)]">
        <DotField />
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_18rem] lg:grid-rows-[auto_1fr] lg:gap-x-16 xl:grid-cols-[1fr_20rem]">
          <HeroGreeting />
          <Image
            src={profilePhoto}
            alt="Aadrij in a dark blazer, standing under a brick archway"
            loading="eager"
            fetchPriority="high"
            className="aspect-4/5 w-full max-w-sm rounded-sm object-cover object-[50%_60%] lg:col-start-2 lg:row-span-2 lg:row-start-1"
          />
          <div>
            <p className="max-w-xl leading-relaxed text-pretty">
              I’m a junior at UCLA studying Computer Science. In the past, I&apos;ve dabbled with research, startups, and industry projects.
              I&apos;m currently automating high-throughput screening at CNSI&apos;s{" "}
              <a className="marker-link" href="https://mssr.cnsi.ucla.edu/" target="_blank" rel="noreferrer">
                Molecular Screening Shared Resource
              </a>
              . Outside of work, I&apos;m a huge fan of sports (NFL and NBA),{" "}
              <a className="marker-link" href="https://dles.aukspot.com/" target="_blank" rel="noreferrer">
                playing games
              </a>
              , the outdoors, cooking, and lifting. I&apos;m currently reading <i>Catch-22</i>  by Joseph Heller and
              watching <i>The Sopranos</i>.
            </p>
            <p className="mt-10 max-w-xl leading-relaxed text-pretty">
              Check out what I&apos;ve built{" "}
              <Link className="marker-link" href="/projects">
                here
              </Link>
              , my{" "}
              <Link className="marker-link" href="/experience">
                past experiences
              </Link>
              , or{" "}
              <Link className="marker-link" href="/about">
                a bit about me
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="mx-auto mt-auto flex w-full max-w-6xl justify-end px-5 pt-20 pb-6 sm:px-8">
          <SocialIcons />
        </div>
      </section>
    </main>
  );
}
