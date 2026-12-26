import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from "lucide-react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";

interface AboutMeAppProps {
  reducedMotion?: boolean;
}

const RESUME_PDF_URL =
  "https://drive.google.com/file/d/1VaWPKeL_VERe4OpYmSjf-wjDBJtVOvqB/view?usp=sharing";
const CONTACT_PHONE_DISPLAY = "+91 6377774957";
const CONTACT_PHONE_TEL = "tel:+916377774957";
const CONTACT_EMAIL = PORTFOLIO_DATA.identity.email;

const HEADING_TEXT = "HI, I'M SARAH.";
const PARAGRAPH_ONE =
  "I'm a Computer Science student passionate about building intelligent systems at the intersection of Artificial Intelligence, Machine Learning and Software Engineering.";
const PARAGRAPH_TWO_PARTS = [
  "I enjoy exploring Generative AI, Retrieval-Augmented Generation, multi-agent architectures and Reinforcement Learning,",
  "and turning complex ideas into practical, scalable applications.",
] as const;
const PARAGRAPH_THREE =
  "Currently pursuing my B.Tech in Computer Science and Engineering at Manipal University Jaipur, I'm continuously exploring new technologies, developing projects and growing as an engineer.";

const INTEREST_KEYWORDS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "RAG Systems",
  "Multi-Agent Architectures",
  "Reinforcement Learning",
  "Software Engineering",
] as const;

const PROFILE_DETAILS = [
  { label: "NAME", value: "Sarah K Somaiya" },
  { label: "EDUCATION", value: "B.Tech Computer Science and Engineering" },
  { label: "UNIVERSITY", value: "Manipal University Jaipur" },
  { label: "CGPA", value: "9.28" },
  { label: "INTERESTS", value: "AI/ML, GenAI, Research and Software Engineering." },
] as const;

export const AboutMeApp: React.FC<AboutMeAppProps> = ({
  reducedMotion = false,
}) => {
  const [imgError, setImgError] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  // Hybrid reveal states (~5.4s full sequence)
  const [headingChars, setHeadingChars] = useState<number>(
    reducedMotion ? HEADING_TEXT.length : 0
  );
  const [p1Chars, setP1Chars] = useState<number>(
    reducedMotion ? PARAGRAPH_ONE.length : 0
  );
  const [p1TypingActive, setP1TypingActive] = useState<boolean>(false);
  const [p2PartCount, setP2PartCount] = useState<number>(reducedMotion ? 2 : 0);
  const [showP3, setShowP3] = useState<boolean>(reducedMotion);
  const [showInterests, setShowInterests] = useState<boolean>(reducedMotion);
  const [showDetails, setShowDetails] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setHeadingChars(HEADING_TEXT.length);
      setP1Chars(PARAGRAPH_ONE.length);
      setP1TypingActive(false);
      setP2PartCount(2);
      setShowP3(true);
      setShowInterests(true);
      setShowDetails(true);
      return;
    }

    let cancelled = false;
    const timeouts: number[] = [];
    const intervals: number[] = [];

    const after = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timeouts.push(id);
    };

    // Reset before starting sequence (StrictMode-safe)
    setHeadingChars(0);
    setP1Chars(0);
    setP1TypingActive(false);
    setP2PartCount(0);
    setShowP3(false);
    setShowInterests(false);
    setShowDetails(false);

    // 1. Heading letter-by-letter (starts 260ms -> finishes ~860ms)
    after(() => {
      let idx = 0;
      const hTimer = window.setInterval(() => {
        if (cancelled) return;
        idx += 1;
        setHeadingChars(idx);
        if (idx >= HEADING_TEXT.length) {
          window.clearInterval(hTimer);
        }
      }, 42);
      intervals.push(hTimer);
    }, 260);

    // 2. Paragraph 1 fast typewriter with blinking cursor (960ms -> ~2380ms)
    after(() => {
      setP1TypingActive(true);
      let count = 0;
      const p1Timer = window.setInterval(() => {
        if (cancelled) return;
        count = Math.min(PARAGRAPH_ONE.length, count + 3);
        setP1Chars(count);
        if (count >= PARAGRAPH_ONE.length) {
          window.clearInterval(p1Timer);
          after(() => setP1TypingActive(false), 140);
        }
      }, 26);
      intervals.push(p1Timer);
    }, 960);

    // 3. Paragraph 2 sentence/clause reveal (2560ms -> ~3550ms)
    after(() => setP2PartCount(1), 2560);
    after(() => setP2PartCount(2), 3220);

    // 4. Paragraph 3 education detail fade + upward reveal (~3880ms)
    after(() => setShowP3(true), 3880);

    // 5. Personal Interests keywords (~4500ms)
    after(() => setShowInterests(true), 4500);

    // 6. Quick Profile Details & Bottom Actions (~4950ms)
    after(() => setShowDetails(true), 4950);

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
    };
  }, [reducedMotion]);

  return (
    <div className="flex h-full w-full flex-col bg-[#F7F4EE] text-[#18181B] md:flex-row md:overflow-hidden">
      {/* LEFT SIDE: Vertical ABOUT ME Rail + Anchored Editorial Portrait */}
      <aside className="relative flex h-[240px] min-[375px]:h-[280px] w-full shrink-0 border-b border-[#18181B]/12 bg-[#EFEAE0] sm:h-[340px] md:h-full md:w-[43%] md:border-b-0 md:border-r">
        {/* Oversized Vertical ABOUT ME Edge Typography */}
        <div
          aria-hidden="true"
          className="flex w-9 sm:w-14 shrink-0 items-center justify-center border-r border-[#18181B]/12 bg-[#EAE3D5] select-none overflow-hidden"
        >
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            className="font-editorial text-xl sm:text-3xl font-semibold uppercase tracking-[0.28em] text-[#18181B]/80 whitespace-nowrap"
          >
            ABOUT ME
          </motion.span>
        </div>

        {/* Rectangular Editorial Portrait Frame */}
        <div className="relative flex-1 overflow-hidden bg-[#E5DEC9]">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -20, scale: 1.04 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            {!imgError ? (
              <img
                src="/images/sarah-profile.webp"
                alt="Sarah K Somaiya"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center select-none"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-editorial text-5xl font-semibold text-[#18181B]/40">
                SS
              </div>
            )}
          </motion.div>

          {/* Subtle Editorial Frame Caption */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18181B]/55 via-[#18181B]/15 to-transparent px-4 pb-3 pt-10">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#FAF8F4]">
              <span>SARAH K SOMAIYA</span>
              <span className="text-[#FDE68A]">PORTFOLIO PROFILE</span>
            </div>
          </div>
        </div>
      </aside>

      {/* RIGHT SIDE: Editorial Typography, Hybrid Intro, Interests, Quick Details & Actions */}
      <div className="flex-1 md:h-full md:overflow-y-auto px-4 py-5 sm:px-9 sm:py-9">
        <div className="mx-auto max-w-xl space-y-7">
          {/* Editorial Issue Eyebrow */}
          <div className="flex items-center justify-between border-b border-[#18181B]/12 pb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#B45309]">
            <span>Personal Dossier</span>
            <span className="text-[#52525B]">Manipal University Jaipur</span>
          </div>

          {/* 1. Heading: Letter-by-letter */}
          <div>
            <h1 className="min-h-[2.6rem] sm:min-h-[3.2rem] font-editorial text-4xl sm:text-[46px] font-semibold leading-[1.05] tracking-tight text-[#141416]">
              {HEADING_TEXT.slice(0, headingChars)}
            </h1>

            {/* 2. First Paragraph: Fast typewriter with blinking cursor that removes when finished */}
            <p className="mt-4 min-h-[4.5rem] text-[14.5px] leading-[1.7] text-[#27272A]">
              <span>{PARAGRAPH_ONE.slice(0, p1Chars)}</span>
              {p1TypingActive && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-[15px] w-[2px] animate-pulse bg-[#B45309] align-middle"
                />
              )}
            </p>

            {/* 3. Second Paragraph: Sentence / phrase-by-phrase reveal */}
            <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#3F3F46]">
              {PARAGRAPH_TWO_PARTS.map((part, idx) => (
                <motion.span
                  key={part}
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={
                    p2PartCount > idx ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }
                  }
                  transition={{ duration: 0.4 }}
                  className="inline"
                >
                  {part}
                  {idx === 0 ? " " : ""}
                </motion.span>
              ))}
            </p>

            {/* 4. Education Detail: Subtle fade & upward movement */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={showP3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3.5 border-l-2 border-[#B45309]/65 pl-3.5 text-[14px] leading-[1.7] text-[#3F3F46]"
            >
              {PARAGRAPH_THREE}
            </motion.p>
          </div>

          {/* 5. Personal Interests */}
          <motion.section
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={showInterests ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45 }}
            className="border-t border-[#18181B]/12 pt-5"
          >
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#71717A]">
              Focus &amp; Interests
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {INTEREST_KEYWORDS.map((keyword) => (
                <span
                  key={keyword}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-[#18181B]/15 bg-[#FAF8F4] px-3 py-1 font-sans text-xs font-medium text-[#27272A] transition duration-200 hover:border-[#B45309]/60 hover:bg-[#FEF3C7]/45 hover:text-[#18181B]"
                >
                  <span className="h-1 w-1 rounded-full bg-[#B45309]/70 transition-transform group-hover:scale-125" />
                  {keyword}
                </span>
              ))}
            </div>
          </motion.section>

          {/* 6. Quick Profile Details */}
          <motion.section
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={showDetails ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45 }}
            className="border-t border-[#18181B]/12 pt-5"
          >
            <dl className="divide-y divide-[#18181B]/10 rounded-xl border border-[#18181B]/12 bg-[#FAF8F4] px-4">
              {PROFILE_DETAILS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B45309]">
                    {row.label}
                  </dt>
                  <dd className="text-xs font-medium text-[#18181B] sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* 7. CONNECT & DOWNLOAD (Resume PDF, Phone & Verified Email integrated inside About Me) */}
            <div className="mt-6 space-y-4 border-t border-[#18181B]/12 pt-5 pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B45309]">
                  CONNECT &amp; DOWNLOAD
                </h2>
                <span className="font-mono text-[10px] text-[#71717A]">
                  Resume PDF &amp; Direct Channels
                </span>
              </div>

              {/* Prominent Download Resume CTA */}
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#18181B] px-4 sm:px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] shadow-sm transition hover:bg-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/50"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Download className="h-3.5 w-3.5 text-[#FDE68A]" />
                  <span>DOWNLOAD RESUME</span>
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Direct Contact Rows: International Phone + Verified Email */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {/* Phone (+91 6377774957) */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#18181B]/12 bg-[#FAF8F4] px-3.5 py-2.5 transition hover:border-[#B45309]/45">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#B45309]/25 bg-[#FEF3C7]/45 text-[#B45309]">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#71717A]">
                        Phone
                      </div>
                      <a
                        href={CONTACT_PHONE_TEL}
                        className="block truncate font-mono text-[11px] font-medium text-[#18181B] hover:text-[#B45309] hover:underline"
                      >
                        {CONTACT_PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_PHONE_DISPLAY, "phone")}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#18181B]/12 bg-white px-2 py-1 font-mono text-[9.5px] font-medium text-[#3F3F46] transition hover:border-[#B45309]/50 hover:text-[#18181B]"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-700" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#B45309]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Email (verified from portfolioData) */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#18181B]/12 bg-[#FAF8F4] px-3.5 py-2.5 transition hover:border-[#B45309]/45">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#18181B]/15 bg-[#EFEAE0] text-[#18181B]">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#71717A]">
                        Email
                      </div>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="block truncate font-mono text-[11px] font-medium text-[#18181B] hover:text-[#B45309] hover:underline"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_EMAIL, "email")}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#18181B]/12 bg-white px-2 py-1 font-mono text-[9.5px] font-medium text-[#3F3F46] transition hover:border-[#B45309]/50 hover:text-[#18181B]"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-700" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#B45309]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export const AboutApp = AboutMeApp;
