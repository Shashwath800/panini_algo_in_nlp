"use client";
import { motion } from "framer-motion";
import { BookOpen, Calendar, ScrollText, Award, Lightbulb, Globe, ChevronRight } from "lucide-react";

const TIMELINE = [
  { year: "~520 BCE", title: "Pāṇini's Era", desc: "Born in Śalātura (modern Lahur, Pakistan). Composed the Aṣṭādhyāyī, the most comprehensive grammar of the ancient world.", color: "#f9a825" },
  { year: "~500 BCE", title: "Aṣṭādhyāyī Completed", desc: "Nearly 4,000 sūtras organized into eight chapters. Established a complete generative grammar for Sanskrit.", color: "#06d6a0" },
  { year: "~300 BCE", title: "Kātyāyana's Vārttikas", desc: "Kātyāyana wrote critical annotations (vārttikas) refining and extending Pāṇini's rules.", color: "#3a86ff" },
  { year: "~150 BCE", title: "Patañjali's Mahābhāṣya", desc: "The 'Great Commentary' by Patañjali — the definitive exposition of Pāṇini's grammar system.", color: "#8338ec" },
  { year: "1800s CE", title: "Western Discovery", desc: "European scholars recognize the Aṣṭādhyāyī's sophistication. Influences the development of modern linguistics.", color: "#ff006e" },
  { year: "1950s CE", title: "Computational Connection", desc: "Noam Chomsky's formal grammar theory draws comparisons to Pāṇini. Backus-Naur Form echoes sūtra notation.", color: "#fb5607" },
  { year: "2000s CE", title: "Sanskrit NLP Research", desc: "Computational implementations of Pāṇinian grammar. Sanskrit Heritage Engine and other digital tools emerge.", color: "#06d6a0" },
  { year: "Today", title: "AI Integration", desc: "Researchers combine Pāṇinian rule systems with neural NLP for hybrid, interpretable language models.", color: "#3a86ff" },
];

const CARDS = [
  { icon: ScrollText, title: "The Aṣṭādhyāyī", desc: "Eight chapters (adhyāyā) containing approximately 3,996 sūtras. Each sūtra is an extremely concise rule that governs some aspect of Sanskrit grammar — from phonology and morphology to syntax. The system is self-contained and complete: given any root and grammatical specification, the rules can derive the correct form.", color: "#06d6a0" },
  { icon: Award, title: "4,000 Sūtras", desc: "Each sūtra is meticulously crafted for maximum brevity. Pāṇini used meta-linguistic markers (anubandhas), abbreviations (pratyāhāras), and reference conventions to compress complex rules into minimal syllables. This economy of expression anticipates data compression and efficient encoding in computer science.", color: "#3a86ff" },
  { icon: Lightbulb, title: "Formal Grammar Systems", desc: "Pāṇini's grammar is generative — it uses a finite set of rules to produce an infinite set of valid Sanskrit expressions. This concept directly precedes modern formal language theory: context-free grammars, finite-state transducers, and production rule systems all share this fundamental property.", color: "#8338ec" },
  { icon: Globe, title: "Why Researchers Compare It to Computation", desc: "The Aṣṭādhyāyī operates like a program: input (root + specifications) → processing (ordered rule application with conflict resolution) → output (correct grammatical form). This input-process-output model, combined with recursion, modularity, and meta-rules, makes it a proto-computational system.", color: "#ff006e" },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }) };

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#f9a825]/10 text-[#f9a825] border border-[#f9a825]/20 mb-4">Historical Context</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">About Pāṇini</h1>
          <p className="text-white/40 max-w-2xl mx-auto">The ancient grammarian whose work anticipated computer science by 2,500 years</p>
        </motion.div>

        {/* Bio Section */}
        <motion.div className="glass-card rounded-2xl p-8 mb-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[#f9a825]/10 shrink-0">
              <BookOpen className="w-8 h-8 text-[#f9a825]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">Who Was Pāṇini?</h2>
              <p className="text-white/45 leading-relaxed text-sm">
                Pāṇini (पाणिनि) was an ancient Indian grammarian, believed to have lived around the 4th century BCE
                in Śalātura (modern Lahur, Pakistan). He is considered the father of linguistics and his magnum opus,
                the <span className="text-[#f9a825]">Aṣṭādhyāyī</span> (अष्टाध्यायी, &quot;Eight Chapters&quot;), is the
                earliest known formal grammar of any language. This work is recognized as one of the greatest
                intellectual achievements of the ancient world — a complete, self-consistent, generative grammar
                that uses formal rules to derive any valid Sanskrit expression from root forms.
              </p>
              <p className="text-white/35 leading-relaxed text-sm mt-3">
                His system of notation was so advanced that scholars have compared it to modern programming languages
                and formal computational systems. The Aṣṭādhyāyī doesn&apos;t just describe Sanskrit — it generates it,
                making it the world&apos;s first known generative grammar and, arguably, the first formal algorithm.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center text-white mb-10">Historical Timeline</h2>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#f9a825]/30 via-[#06d6a0]/20 to-transparent" />

            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`relative flex items-start gap-4 md:gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : ""}`}>
                    <div className="glass-card rounded-xl p-4 inline-block">
                      <div className="text-xs font-mono mb-1" style={{ color: item.color }}>{item.year}</div>
                      <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-xs text-white/35 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2">
                    <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: item.color, background: `${item.color}30` }} />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Knowledge Cards */}
        <div>
          <h2 className="text-2xl font-bold text-center text-white mb-10">Key Concepts</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 group"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl shrink-0" style={{ background: `${card.color}12` }}>
                    <card.icon className="w-5 h-5" style={{ color: card.color }} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-2 flex items-center gap-1">
                      {card.title}
                      <ChevronRight className="w-3 h-3 text-white/20 group-hover:text-white/40 transition-colors" />
                    </h3>
                    <p className="text-xs text-white/40 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Manuscript-style quote */}
        <motion.div
          className="mt-16 glass-card rounded-2xl p-8 text-center relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 opacity-[0.02] text-6xl leading-none overflow-hidden pointer-events-none select-none break-all">
            अथ शब्दानुशासनम् वृद्धिरादैच् अदेङ्गुणः इको गुणवृद्धी स्थानिवदादेशोऽनल्विधौ तस्मिन्निति निर्दिष्टे पूर्वस्य शषसरसि षष्ठी स्थानेऽन्तरतमः
          </div>
          <div className="relative">
            <p className="text-2xl text-[#f9a825] font-serif mb-3">अथ शब्दानुशासनम्</p>
            <p className="text-sm text-white/40 italic">&quot;Now begins the instruction on words&quot;</p>
            <p className="text-xs text-white/25 mt-2">— Sūtra 1.1.1 of the Aṣṭādhyāyī</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
