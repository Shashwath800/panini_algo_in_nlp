"use client";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Brain, Cpu, Code2, Network, Sparkles, ArrowRight,
  BookOpen, Languages, Workflow, Binary, FileText, MessageSquare,
  AlertTriangle, Eye, Shield, Search, Lightbulb, Lock, Unlock, GitBranch
} from "lucide-react";

const NeuralBackground = dynamic(() => import("@/components/three/NeuralBackground"), { ssr: false });

const FLOATING_CHARS = ["अ","आ","इ","ई","उ","ऊ","ऋ","ए","ओ","ं","ः","क","ख","ग","घ","च","छ","ज","ट","ड","त","थ","द","न","प","फ","ब","म","य","र","ल","व","श","ष","स","ह"];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }) };

/* ---- Problem & Solution data ---- */
const PROBLEMS = [
  { icon: AlertTriangle, title: "Lexical Ambiguity", desc: "Words with multiple meanings (e.g., 'bank', 'bat', 'crane') cause neural models to rely on statistical context, often guessing wrong in edge cases.", color: "#ff006e" },
  { icon: Search, title: "Structural Ambiguity", desc: "'I saw the man with the telescope' — who has the telescope? Attention-based parsers produce conflicting dependency attachments.", color: "#fb5607" },
  { icon: Lock, title: "Black-Box Opacity", desc: "Transformer models use billions of parameters with no human-readable explanation. We cannot audit WHY a model chose a specific parse or meaning.", color: "#ff006e" },
  { icon: AlertTriangle, title: "Hallucination & Invalid Output", desc: "Generative models produce grammatically invalid or factually wrong output with high confidence — no formal guarantee of correctness.", color: "#fb5607" },
];

const SOLUTIONS = [
  { icon: Unlock, title: "Explicit Root Identification", desc: "Pāṇini's dhātu-pāṭha identifies word roots with zero ambiguity — each morpheme maps to a single, well-defined semantic unit.", color: "#06d6a0" },
  { icon: Eye, title: "Traceable Rule Application", desc: "Every transformation cites the specific sūtra applied. Full audit trail: input → rule → output at each step.", color: "#06d6a0" },
  { icon: Shield, title: "Kāraka Role Assignment", desc: "Formal case-marking (vibhakti) rules unambiguously assign semantic roles — subject, object, instrument — eliminating structural ambiguity.", color: "#06d6a0" },
  { icon: GitBranch, title: "Deterministic Derivation", desc: "Rule-based output is provably correct. No hallucination — every generated form is validated by the grammar system.", color: "#06d6a0" },
];

const SECTIONS = [
  { icon: Brain, title: "What is Explainable AI?", desc: "Explainable AI (XAI) aims to make AI decision-making transparent and interpretable. Unlike black-box models, explainable systems let humans understand WHY a particular output was produced." },
  { icon: Languages, title: "Why Sanskrit Grammar?", desc: "Sanskrit's highly structured, rule-based grammar provides an inherently explainable framework for language processing — every step is traceable to a specific rule with clear linguistic justification." },
  { icon: Cpu, title: "The NLP Ambiguity Crisis", desc: "Modern NLP systems struggle with ambiguity: lexical (word meaning), structural (parse attachment), and semantic (intended meaning). Statistical models guess — Pāṇinian rules determine." },
  { icon: BookOpen, title: "Symbolic AI Meets Neural NLP", desc: "Hybrid architectures combining Pāṇini's symbolic rule system with neural pattern recognition offer the best of both worlds: interpretability AND statistical power." },
];

const CONCEPTS = [
  { icon: Binary, title: "Symbolic AI", desc: "Rule-based reasoning with explicit knowledge representation — the Pāṇinian approach to AI.", color: "#06d6a0" },
  { icon: Code2, title: "Interpretable Rules", desc: "Every sūtra is a traceable, auditable transformation — the antidote to black-box opacity.", color: "#3a86ff" },
  { icon: Network, title: "Ambiguity Resolution", desc: "Formal case-marking and role assignment eliminate parse ambiguity at the structural level.", color: "#8338ec" },
  { icon: Workflow, title: "Explainable Parsing", desc: "Step-by-step derivation with cited rules — interpretable by design, not by post-hoc explanation.", color: "#ff006e" },
  { icon: FileText, title: "Formal Morphology", desc: "Deterministic suffix rules produce correct forms for any input — no statistical guesswork.", color: "#fb5607" },
  { icon: MessageSquare, title: "Verified Generation", desc: "Output validated by the rule system — guaranteed grammatically correct, zero hallucination.", color: "#f9a825" },
];

const PIPELINE_STEPS = [
  { label: "Ambiguous Input", sub: "Detect ambiguity", color: "#ff006e" },
  { label: "Rule Processing", sub: "Apply sūtras", color: "#06d6a0" },
  { label: "Role Assignment", sub: "Kāraka analysis", color: "#3a86ff" },
  { label: "Structured Output", sub: "Unambiguous result", color: "#06d6a0" },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <NeuralBackground />

      {/* Floating Sanskrit characters */}
      <div className="fixed inset-0 pointer-events-none -z-5 overflow-hidden">
        {FLOATING_CHARS.slice(0, 18).map((ch, i) => (
          <motion.span
            key={i}
            className="absolute text-white/[0.04] text-2xl md:text-4xl select-none"
            style={{ left: `${(i * 5.5) % 95}%`, top: `${(i * 7.3 + 5) % 90}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.03, 0.07, 0.03] }}
            transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      {/* ===== HERO ===== */}
      <section className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#06d6a0]/10 text-[#06d6a0] border border-[#06d6a0]/20 mb-6">
              Explainable AI × Computational Linguistics
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-gradient">Ancient Indian Linguistics</span>
            <br />
            <span className="text-white">Inspiring</span>{" "}
            <span className="text-gradient">Explainable AI</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-white/50 max-w-3xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Using principles from Pāṇini&apos;s rule-based Sanskrit grammar system to
            <span className="text-[#06d6a0]"> improve interpretability</span> and
            <span className="text-[#06d6a0]"> reduce ambiguity</span> in modern NLP pipelines.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <Link href="/demo" className="inline-flex items-center gap-2 px-6 py-3 bg-[#06d6a0] text-[#060612] font-semibold rounded-xl hover:bg-[#06d6a0]/90 transition-all glow-cyan">
              <Sparkles className="w-4 h-4" /> Try Interactive Demo
            </Link>
            <Link href="/comparison" className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-white/80 rounded-xl hover:bg-white/5 transition-all">
              Explore Research <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== PROBLEM & SOLUTION ===== */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 className="text-3xl font-bold text-center mb-3 text-white" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            The Problem & The Solution
          </motion.h2>
          <motion.p className="text-center text-white/40 mb-14 max-w-3xl mx-auto" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Modern NLP systems face fundamental ambiguity and interpretability challenges.
            Indian Knowledge Systems offer a path forward.
          </motion.p>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Problems */}
            <div>
              <motion.div className="flex items-center gap-2 mb-6" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="p-2 rounded-lg bg-[#ff006e]/10"><AlertTriangle className="w-5 h-5 text-[#ff006e]" /></div>
                <h3 className="text-lg font-semibold text-[#ff006e]">NLP Ambiguity Problems</h3>
              </motion.div>
              <div className="space-y-4">
                {PROBLEMS.map((p, i) => (
                  <motion.div key={p.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                    className="glass-card rounded-xl p-5 border-[#ff006e]/10 hover:border-[#ff006e]/25 transition-all">
                    <div className="flex items-start gap-3">
                      <p.icon className="w-4 h-4 text-[#ff006e] mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1">{p.title}</h4>
                        <p className="text-xs text-white/40 leading-relaxed">{p.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <motion.div className="flex items-center gap-2 mb-6" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="p-2 rounded-lg bg-[#06d6a0]/10"><Lightbulb className="w-5 h-5 text-[#06d6a0]" /></div>
                <h3 className="text-lg font-semibold text-[#06d6a0]">Pāṇini-Inspired Solutions</h3>
              </motion.div>
              <div className="space-y-4">
                {SOLUTIONS.map((s, i) => (
                  <motion.div key={s.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                    className="glass-card rounded-xl p-5 border-[#06d6a0]/10 hover:border-[#06d6a0]/25 transition-all">
                    <div className="flex items-start gap-3">
                      <s.icon className="w-4 h-4 text-[#06d6a0] mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1">{s.title}</h4>
                        <p className="text-xs text-white/40 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INFO SECTIONS ===== */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 className="text-3xl font-bold text-center mb-16 text-gradient" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Why Indian Knowledge Systems Matter for AI
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {SECTIONS.map((s, i) => (
              <motion.div key={s.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card rounded-2xl p-6 group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#06d6a0]/10 group-hover:bg-[#06d6a0]/20 transition-colors">
                    <s.icon className="w-6 h-6 text-[#06d6a0]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONCEPT CARDS ===== */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 className="text-3xl font-bold text-center mb-4 text-white" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Core Principles
          </motion.h2>
          <motion.p className="text-center text-white/40 mb-12 max-w-2xl mx-auto" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            How Pāṇini&apos;s approach addresses fundamental limitations of modern NLP
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONCEPTS.map((c, i) => (
              <motion.div key={c.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 group cursor-default" whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}>
                <div className="p-3 rounded-xl mb-4 inline-block" style={{ background: `${c.color}15` }}>
                  <c.icon className="w-6 h-6" style={{ color: c.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{c.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PIPELINE FLOW ===== */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2 className="text-3xl font-bold text-center mb-4 text-white" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Interpretable Processing Pipeline
          </motion.h2>
          <motion.p className="text-center text-white/40 mb-14" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Ambiguous Input → Rule-Based Resolution → Unambiguous Structured Output
          </motion.p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
            {PIPELINE_STEPS.map((step, i) => (
              <motion.div key={step.label} className="flex items-center" custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="glass-card rounded-2xl p-5 text-center min-w-[160px]" style={{ borderColor: `${step.color}30` }}>
                  <div className="text-sm font-semibold mb-1" style={{ color: step.color }}>{step.label}</div>
                  <div className="text-xs text-white/40">{step.sub}</div>
                </div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <motion.div className="hidden md:flex items-center mx-2" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}>
                    <div className="w-8 h-0.5 rounded-full" style={{ background: `linear-gradient(to right, ${step.color}, ${PIPELINE_STEPS[i + 1].color})` }} />
                    <ArrowRight className="w-4 h-4" style={{ color: PIPELINE_STEPS[i + 1].color }} />
                  </motion.div>
                )}
                {i < PIPELINE_STEPS.length - 1 && (
                  <motion.div className="flex md:hidden items-center my-1" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}>
                    <ArrowRight className="w-4 h-4 rotate-90" style={{ color: step.color }} />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <motion.div className="max-w-3xl mx-auto text-center glass-card rounded-3xl p-10" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">See Ambiguity Resolution in Action</h2>
          <p className="text-white/40 mb-8">Enter ambiguous text and watch Pāṇini&apos;s rules resolve it through an interpretable, step-by-step pipeline</p>
          <Link href="/demo" className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#06d6a0] text-[#060612] font-semibold rounded-xl hover:bg-[#06d6a0]/90 transition-all glow-cyan text-lg">
            <Sparkles className="w-5 h-5" /> Launch Demo
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
