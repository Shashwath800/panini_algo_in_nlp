"use client";
import { motion } from "framer-motion";
import { Bot, Cog, GraduationCap, Search, FlaskConical, Rocket, Sparkles, Eye, Shield, Brain, GitBranch } from "lucide-react";

const FUTURES = [
  { icon: Eye, title: "Inherently Interpretable NLP Models", desc: "Hybrid architectures that embed Pāṇinian symbolic rules directly into neural network pipelines — producing models that are interpretable by construction, not by post-hoc approximation.", color: "#06d6a0" },
  { icon: Shield, title: "Hallucination-Free Language Models", desc: "Constrained generation systems where neural fluency is validated by formal grammar rules — every output is provably grammatically correct, eliminating confident-but-wrong generations.", color: "#3a86ff" },
  { icon: Brain, title: "Neuro-Symbolic NLP Architectures", desc: "Combining the pattern-recognition power of transformers with the deterministic precision of Pāṇinian rules — achieving both statistical accuracy and formal explainability.", color: "#8338ec" },
  { icon: GraduationCap, title: "Explainable AI Tutoring Systems", desc: "Intelligent language tutoring platforms that show step-by-step derivations with cited rules — teaching grammar through transparent, auditable processes inspired by the Aṣṭādhyāyī.", color: "#ff006e" },
  { icon: GitBranch, title: "Ambiguity-Aware Parsing Systems", desc: "Parsers that explicitly detect, classify, and resolve ambiguity using formal case-marking rules — moving beyond statistical disambiguation to deterministic resolution.", color: "#fb5607" },
  { icon: FlaskConical, title: "IKS-Inspired Computational Linguistics", desc: "Research programs that systematically study Indian Knowledge Systems (IKS) for insights applicable to modern NLP — from Pāṇini's grammar to Bharata's semiotics to Navya-Nyāya logic.", color: "#f9a825" },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }) };

export default function FuturePage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#fb5607]/10 text-[#fb5607] border border-[#fb5607]/20 mb-4">
            <Rocket className="w-3 h-3 inline mr-1" />Research Frontiers
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Future Scope</h1>
          <p className="text-white/40 max-w-2xl mx-auto">
            How Indian Knowledge Systems can drive the next generation of explainable, interpretable AI architectures
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FUTURES.map((f, i) => (
            <motion.div key={f.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="relative glass-card rounded-2xl p-6 group overflow-hidden" whileHover={{ scale: 1.03 }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `linear-gradient(135deg, transparent 30%, ${f.color}08 50%, transparent 70%)` }} />
              <div className="relative">
                <div className="p-3 rounded-xl mb-4 inline-block" style={{ background: `${f.color}12` }}>
                  <f.icon className="w-6 h-6" style={{ color: f.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{f.desc}</p>
                <div className="mt-4 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" style={{ color: f.color }} />
                  <span className="text-[10px] uppercase tracking-wider" style={{ color: `${f.color}80` }}>Emerging Research</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-16 glass-card rounded-2xl p-8 text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h3 className="text-xl font-bold text-gradient mb-4">The Vision</h3>
          <p className="text-white/45 max-w-3xl mx-auto text-sm leading-relaxed">
            The future of AI lies not in ever-larger black boxes, but in systems that are
            <span className="text-[#06d6a0]"> transparent, interpretable, and linguistically grounded</span>.
            Indian Knowledge Systems — from Pāṇini&apos;s formal grammar to Navya-Nyāya logic — offer
            2,500 years of rigorous formal thinking that can inspire the next generation of explainable AI.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
