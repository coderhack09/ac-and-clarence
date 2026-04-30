"use client"

import React from 'react';
import Link from 'next/link';
import { StorySection } from '@/components/StorySection';
import { Cinzel } from "next/font/google";
import { siteConfig } from '@/content/site';

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: "400",
})

// Palette lives in globals.css → @theme inline → --color-motif-*
// Edit there once to update every component.

export function LoveStory() {
  return (
    <div className="min-h-screen bg-motif-cream overflow-x-hidden">


      <div className="text-center text-motif-medium z-0 relative px-4">
        <div className="w-12 sm:w-16 h-[1px] bg-motif-silver mx-auto mb-4 sm:mb-6 opacity-60"></div>
        <h1
           className="lighten-regular text-[32px] sm:text-[40px] md:text-[48px] lg:text-[56px] xl:text-[64px] leading-tight"
           style={{ color: 'var(--color-motif-deep)' }}
          >
          Our Love Story
          </h1>

        {/* <p className={`${cinzel.className} text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl tracking-[0.14em] sm:tracking-[0.18em] font-normal leading-tight text-motif-medium mb-1`}>
          Every photograph tells a story of {siteConfig.couple.brideNickname} & {siteConfig.couple.groomNickname}'s journey to forever
        </p> */}
      </div>

      {/* SECTION 1: Top - Dark */}
      <StorySection
        theme="light"
        layout="image-left"
        isFirst={true}
        title="A Love Meant to Last"
        imageSrc="/mobile_background/couple (24).webp"
        text={
          <>
            <p className="mb-4">
            Clarence and AC’s story began in the simplest way—two paths crossing at the right time. What started as a casual connection slowly grew into something meaningful, something neither of them expected but both came to cherish.
            </p>
           
          </>
        }
      />

      {/* SECTION 2: Middle - Light */}
      <StorySection
        theme="dark"
        layout="image-right"
        imageSrc="/mobile_background/couple (49).webp"
        // title="Became a Couple (2019)"
        text={
          <>
            <p>
            In the beginning, it was the small conversations that mattered. Late-night chats, shared laughter, and moments of getting to know each other built a quiet foundation of trust and comfort.
            </p>
          </>
        }
      />

      {/* SECTION 3: Bottom - Dark */}
      <StorySection
        theme="light"
        layout="image-left"
        isLast={true}
        imageSrc="/mobile_background/couple (28).webp"
        // title="The Proposal (2025)"
        text={
          <>
            <p>
            Clarence admired AC’s warmth, the way kindness seemed to come naturally. AC, in turn, found strength and sincerity in Clarence—a steady presence that felt safe and reassuring.
            </p>
           
          </>
        }
      />
            {/* SECTION 2: Middle - Light */}
            <StorySection
        theme="dark"
        layout="image-right"
        imageSrc="/mobile_background/couple (1).webp"
        // title="Became a Couple (2019)"
        text={
          <>
            <p>
            As days turned into months, their bond deepened. It wasn’t just about being together; it was about understanding each other even in silence, about feeling at home in each other’s presence.
            </p>
          </>
        }
      />

      {/* SECTION 3: Bottom - Dark */}
      <StorySection
        theme="light"
        layout="image-left"
        isLast={true}
        imageSrc="/mobile_background/couple (46).webp"
        // title="The Proposal (2025)"
        text={
          <>
            <p>
            They learned to celebrate the little things—simple dates, shared meals, and everyday victories. Love, for them, wasn’t grand gestures alone, but consistency and care.
            </p>
           
          </>
        }
      />
            {/* SECTION 2: Middle - Light */}
            <StorySection
        theme="dark"
        layout="image-right"
        imageSrc="/mobile_background/couple (47).webp"
        // title="Became a Couple (2019)"
        text={
          <>
            <p>
            Like any journey, theirs had challenges. Yet instead of pulling them apart, those moments taught them patience, communication, and the importance of choosing each other every day.
            </p>
          </>
        }
      />

      {/* SECTION 3: Bottom - Dark */}
      <StorySection
        theme="light"
        layout="image-left"
        isLast={true}
        imageSrc="/mobile_background/couple (32).webp"
        // title="The Proposal (2025)"
        text={
          <>
            <p>
            Clarence and AC discovered that love is not perfect—it grows, it adjusts, and it strengthens over time. It is found in forgiveness, in effort, and in staying when things get difficult.
            </p>
           
          </>
        }
      />
            {/* SECTION 2: Middle - Light */}
            <StorySection
        theme="dark"
        layout="image-right"
        imageSrc="/mobile_background/couple (18).webp"
        // title="Became a Couple (2019)"
        text={
          <>
            <p>
            Their story is built on mutual respect and shared dreams. They support one another, lifting each other higher and believing in what they can become together.
            </p>
          </>
        }
      />

      {/* SECTION 3: Bottom - Dark */}
      <StorySection
        theme="light"
        layout="image-left"
        isLast={true}
        imageSrc="/mobile_background/couple (29).webp"
        // title="The Proposal (2025)"
        text={
          <>
            <p>
            Through every season, their love continues to evolve. What once started as a spark has become a steady flame—calm, strong, and enduring.
            </p>
           
          </>
        }
      />
            {/* SECTION 2: Middle - Light */}
            <StorySection
        theme="dark"
        layout="image-right"
        imageSrc="/mobile_background/couple (41).webp"
        // title="Became a Couple (2019)"
        text={
          <>
            <p>
            Clarence and AC remind us that love doesn’t have to be complicated. Sometimes, it’s simply about finding the right person who makes everything feel easier, lighter, and more meaningful.
            </p>
          </>
        }
      />

      {/* SECTION 3: Bottom - Dark */}
      <StorySection
        theme="light"
        layout="image-left"
        isLast={true}
        imageSrc="/mobile_background/couple (33).webp"
        // title="The Proposal (2025)"
        text={
          <>
            <p>
            And as their journey continues, one thing remains certain—their story is not just about how they met, but about how they keep choosing each other, again and again, every single day.
            </p>
           
          </>
        }
      />

      
      {/* Footer Decoration */}
      <div className="bg-motif-cream pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24 text-center text-motif-deep z-0 relative px-4">
        <div className="w-12 sm:w-16 h-[1px] bg-motif-silver mx-auto mb-4 sm:mb-6 opacity-60"></div>

        {/* Bible Verse */}
        <div className="max-w-xs sm:max-w-sm md:max-w-md mx-auto mb-10 sm:mb-12 px-4">
          <p className={`${cinzel.className} text-sm sm:text-[0.95rem] md:text-base italic leading-relaxed tracking-wide text-motif-deep/75`}>
            &ldquo;Love is patient, love is kind.
            <br />
            It does not envy, it does not boast,
            <br />
            it is not proud.&rdquo;
          </p>
          <div className="w-6 h-px bg-motif-deep/30 mx-auto my-3" />
          <p className={`${cinzel.className} text-[0.6rem] sm:text-[0.65rem] tracking-[0.25em] uppercase text-motif-deep/45`}>
            1 Corinthians 13:4
          </p>
        </div>

        <Link 
          href="#guest-list"
          className={`${cinzel.className} group relative inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 text-[0.7rem] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase font-normal text-motif-cream bg-motif-deep rounded-sm border border-motif-deep transition-all duration-300 hover:bg-motif-accent hover:border-motif-accent hover:text-motif-cream hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-motif-soft/50 focus-visible:ring-offset-2 focus-visible:ring-offset-motif-cream`}
        >
          <span className="relative z-10">Join us</span>
          {/* Subtle glow effect on hover */}
          <div className="absolute inset-0 rounded-sm bg-motif-soft opacity-0 group-hover:opacity-25 blur-md transition-opacity duration-300 -z-0"></div>
        </Link>
      </div>

    </div>
  );
}

