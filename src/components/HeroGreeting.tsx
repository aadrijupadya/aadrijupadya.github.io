import type { CSSProperties } from "react";

const GREETING_WORDS = ["Hi,", "I'm"] as const;
const FIRST_NAME = "Aadrij!";
const LETTER_STAGGER_MS = 45;
const GREETING_DELAY_MS = 100;
const MARKER_DELAY_MS = 450;
const NAME_DELAY_MS = 650;

interface AnimatedLettersProps {
  text: string;
  /** Delay before the first letter starts, in milliseconds. */
  delayMs: number;
}

/** Splits text into letters that spring in one after another and lift on hover. */
function AnimatedLetters({ text, delayMs }: AnimatedLettersProps) {
  return Array.from(text).map((letter, index) => {
    const style: CSSProperties = { animationDelay: `${delayMs + index * LETTER_STAGGER_MS}ms` };
    return (
      <span key={index} className="hero-letter" style={style}>
        {letter}
      </span>
    );
  });
}

/**
 * Animated home page heading. The greeting springs in, a thin stroke draws
 * across, then the name lands on it. Screen readers get the plain sentence.
 */
export function HeroGreeting() {
  return (
    <h1 className="text-7xl leading-none tracking-tighter lowercase sm:text-8xl lg:text-[5.5rem] xl:text-[7rem]">
      <span className="sr-only">{`${GREETING_WORDS.join(" ")} ${FIRST_NAME}`}</span>
      <span aria-hidden>
        {GREETING_WORDS.map((word, index) => (
          <span key={word} className="mr-[0.22em] inline-block whitespace-nowrap">
            <AnimatedLetters text={word} delayMs={GREETING_DELAY_MS + index * word.length * LETTER_STAGGER_MS} />
          </span>
        ))}
        <span className="relative inline-block whitespace-nowrap">
          <span className="hero-marker absolute inset-x-0 -bottom-[0.02em] h-0.5 bg-accent" style={{ animationDelay: `${MARKER_DELAY_MS}ms` }} />
          <AnimatedLetters text={FIRST_NAME} delayMs={NAME_DELAY_MS} />
        </span>
      </span>
    </h1>
  );
}
