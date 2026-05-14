"use client";
import { motion } from "framer-motion";
import { BookOpen, Cpu, ArrowLeftRight, Zap, GitBranch, Database, Code2, Network, Eye, AlertTriangle, Lock, Unlock, Shield, Search, Layers } from "lucide-react";

const COMPARISONS = [
  {
    problem: "Tokenization creates ambiguous sub-word fragments",
    blackbox: { title: "BPE / WordPiece Tokenizer", desc: "Splits text into sub-word units based on frequency statistics. No linguistic awareness. Morpheme boundaries are often broken, creating tokens with no semantic meaning (e.g., 'un' + '##believ' + '##able').", icon: Lock, color: "#ff006e" },
    panini: { title: "Dhātu-Pāṭha Root Identification", desc: "Identifies linguistically grounded root forms (dhātu). Every token maps to a single, well-defined unit with clear semantic identity. Zero ambiguity in tokenization.", icon: Unlock, color: "#06d6a0" },
  },
  {
    problem: "Model cannot explain why it chose a particular parse",
    blackbox: { title: "Opaque Neural Weights", desc: "Billions of parameters trained via gradient descent. No single weight is human-readable. The model produces output but cannot provide a reason for its decision — it's a statistical correlation, not reasoning.", icon: Lock, color: "#ff006e" },
    panini: { title: "Explicit Sūtra Application", desc: "Every transformation cites the specific sūtra (rule) applied, with its number, name, and linguistic justification. Full audit trail from input to output — interpretable by design.", icon: Eye, color: "#06d6a0" },
  },
  {
    problem: "Morphological analysis fails on unseen word forms",
    blackbox: { title: "Statistical Morphology", desc: "Learned from training data — struggles with rare, novel, or out-of-vocabulary forms. Cannot derive new words it hasn't seen. Errors are unexplainable.", icon: Lock, color: "#ff006e" },
    panini: { title: "Rule-Based Derivation", desc: "Guṇa/vṛddhi substitutions and suffix rules deterministically produce correct forms for ANY valid input combination. Systematic, not statistical — works on novel forms.", icon: Zap, color: "#06d6a0" },
  },
  {
    problem: "Structural ambiguity in dependency parsing",
    blackbox: { title: "Attention-Based Parser", desc: "Uses attention scores as proxies for grammatical relationships. Ambiguous attachments are common (e.g., PP-attachment ambiguity). Different heads attend differently — inconsistent.", icon: Lock, color: "#ff006e" },
    panini: { title: "Kāraka Role Assignment", desc: "Formal case-marking (vibhakti) rules unambiguously assign semantic roles: kartā (agent), karma (patient), karaṇa (instrument). Each word's function is explicitly determined.", icon: Shield, color: "#06d6a0" },
  },
  {
    problem: "Generated output may be grammatically invalid",
    blackbox: { title: "Neural Decoder", desc: "Beam search / greedy decoding can produce hallucinated, contradictory, or grammatically invalid output. No formal guarantee of correctness. High confidence on wrong answers.", icon: Lock, color: "#ff006e" },
    panini: { title: "Validated Generation", desc: "Rule-derived output is provably correct — every generated form is validated by the grammar system. Zero hallucination. Output either follows the rules or is rejected.", icon: Shield, color: "#06d6a0" },
  },
  {
    problem: "Post-hoc explanations don't reflect actual reasoning",
    blackbox: { title: "LIME / SHAP Explanations", desc: "Post-hoc methods approximate what features influenced output, but don't reveal the model's actual reasoning process. Often inconsistent and misleading.", icon: Search, color: "#ff006e" },
    panini: { title: "Inherently Interpretable", desc: "No post-hoc explanation needed — the derivation IS the explanation. Each step in the pipeline is transparent, auditable, and linguistically grounded. Interpretable by construction.", icon: Eye, color: "#06d6a0" },
  },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }) };

export default function ComparisonPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#ff006e]/10 text-[#ff006e] border border-[#ff006e]/20 mb-4">
            Interpretability Analysis
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Black-Box NLP vs Pāṇini&apos;s Explainable Grammar
          </h1>
          <p className="text-white/40 max-w-3xl mx-auto">
            Side-by-side analysis: how modern NLP creates ambiguity, and how Pāṇini&apos;s rule-based approach resolves it
          </p>
        </motion.div>

        {/* Column headers */}
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-6 mb-8">
          <motion.div className="glass-card rounded-2xl p-5 text-center border-[#ff006e]/15" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Lock className="w-8 h-8 text-[#ff006e] mx-auto mb-2" />
            <h2 className="text-lg font-semibold text-[#ff006e]">Black-Box NLP</h2>
            <p className="text-xs text-white/30 mt-1">Opaque • Statistical • Ambiguous</p>
          </motion.div>
          <div className="hidden md:flex items-center">
            <AlertTriangle className="w-5 h-5 text-white/20" />
          </div>
          <motion.div className="glass-card rounded-2xl p-5 text-center border-[#06d6a0]/15" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Eye className="w-8 h-8 text-[#06d6a0] mx-auto mb-2" />
            <h2 className="text-lg font-semibold text-[#06d6a0]">Pāṇini&apos;s Explainable System</h2>
            <p className="text-xs text-white/30 mt-1">Transparent • Rule-Based • Unambiguous</p>
          </motion.div>
        </div>

        {/* Comparison rows */}
        <div className="space-y-6">
          {COMPARISONS.map((c, i) => (
            <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {/* Problem label */}
              <div className="text-center mb-3">
                <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-white/25 bg-white/5 px-3 py-1 rounded-full">
                  <AlertTriangle className="w-3 h-3" /> Problem: {c.problem}
                </span>
              </div>

              <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-stretch">
                {/* Black-box side */}
                <div className="glass-card rounded-2xl p-5 border-[#ff006e]/10 hover:border-[#ff006e]/20 transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 rounded-lg bg-[#ff006e]/10">
                      <c.blackbox.icon className="w-4 h-4 text-[#ff006e]" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#ff006e]">{c.blackbox.title}</h3>
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed">{c.blackbox.desc}</p>
                </div>

                {/* Connector */}
                <div className="hidden md:flex flex-col items-center justify-center">
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}>
                    <ArrowLeftRight className="w-5 h-5 text-white/20" />
                  </motion.div>
                </div>

                {/* Pāṇini side */}
                <div className="glass-card rounded-2xl p-5 border-[#06d6a0]/10 hover:border-[#06d6a0]/20 transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 rounded-lg bg-[#06d6a0]/10">
                      <c.panini.icon className="w-4 h-4 text-[#06d6a0]" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#06d6a0]">{c.panini.title}</h3>
                  </div>
                  <p className="text-xs text-white/40 leading-relaxed">{c.panini.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.div className="glass-card rounded-2xl p-8 mt-12 text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <Database className="w-8 h-8 text-[#06d6a0] mx-auto mb-3" />
          <h3 className="text-xl font-bold text-white mb-3">The Case for Interpretable NLP</h3>
          <p className="text-white/50 max-w-3xl mx-auto text-sm leading-relaxed">
            Modern black-box NLP systems achieve high accuracy but cannot explain their reasoning,
            produce ambiguous parses, and hallucinate confidently. Pāṇini&apos;s 2,500-year-old grammar
            system offers a complementary approach: <span className="text-[#06d6a0]">rule-based processing that is transparent,
            deterministic, and interpretable at every step</span>. Hybrid architectures combining symbolic
            Pāṇinian rules with neural statistical power represent the future of explainable AI.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
