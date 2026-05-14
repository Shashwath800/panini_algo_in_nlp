"use client";
import { motion } from "framer-motion";
import { Globe, Mic, Brain, GitBranch, MessageCircle, Volume2, BookOpen, ArrowRight, Shield, Eye, Search } from "lucide-react";
import Link from "next/link";

const APPLICATIONS = [
  { icon: Globe, title: "Interpretable Machine Translation", desc: "Rule-based morphological analysis provides traceable word-form derivation — every translation step cites the specific grammatical rule applied, unlike opaque neural MT.", color: "#06d6a0", insight: "Sanskrit's formal case-marking eliminates the attachment ambiguity that plagues neural translation of complex sentences." },
  { icon: Brain, title: "Explainable Semantic Analysis", desc: "Kāraka theory provides an explicit, rule-based framework for semantic role labeling — assigning agent, patient, and instrument roles without statistical guessing.", color: "#3a86ff", insight: "Unlike attention-based SRL that produces probability distributions, kāraka rules produce deterministic, unambiguous role assignments." },
  { icon: GitBranch, title: "Unambiguous Dependency Parsing", desc: "Formal vibhakti (case-marking) rules resolve structural ambiguity at the grammar level — PP-attachment and scope ambiguities are eliminated by explicit morphological markers.", color: "#8338ec", insight: "Sanskrit's rich inflectional morphology encodes syntactic relationships directly in word forms, making parse trees unambiguous." },
  { icon: Eye, title: "Auditable NLP Pipelines", desc: "Every processing step in a Pāṇinian pipeline cites the specific sūtra applied — creating a full audit trail from input to output, essential for high-stakes AI applications.", color: "#ff006e", insight: "Medical, legal, and financial NLP systems require explainability. Rule-based systems provide this inherently." },
  { icon: Shield, title: "Hallucination-Free Generation", desc: "Rule-validated output guarantees grammatical correctness. Unlike neural decoders that can produce invalid text with high confidence, rule-based generation is provably correct.", color: "#fb5607", insight: "A Pāṇinian generator either produces a valid form by following rules, or rejects the input — no hallucination." },
  { icon: Search, title: "Interpretable Information Retrieval", desc: "Morphological analysis with explicit derivation rules enables linguistically-aware search — resolving query ambiguity through grammatical analysis rather than keyword matching.", color: "#f9a825", insight: "Root-based search with sandhi splitting retrieves semantically related forms that keyword search would miss." },
  { icon: MessageCircle, title: "Transparent Conversational AI", desc: "Rule-based intent parsing provides interpretable command understanding — each parsed intent traces back to specific grammatical rules, enabling users to understand AI decisions.", color: "#06d6a0", insight: "Hybrid symbolic-neural chatbots combine Pāṇinian precision with neural fluency for trustworthy interaction." },
];

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }) };

export default function ApplicationsPage() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#3a86ff]/10 text-[#3a86ff] border border-[#3a86ff]/20 mb-4">Practical Applications</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Interpretable NLP Applications</h1>
          <p className="text-white/40 max-w-2xl mx-auto">
            How Pāṇinian principles improve interpretability and reduce ambiguity across real-world NLP systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {APPLICATIONS.map((app, i) => (
            <motion.div key={app.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300">
              <div className="p-3 rounded-xl mb-4 inline-block" style={{ background: `${app.color}12` }}>
                <app.icon className="w-6 h-6" style={{ color: app.color }} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{app.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed mb-4">{app.desc}</p>
              <div className="border-t border-white/5 pt-3">
                <div className="flex items-start gap-1">
                  <Eye className="w-3 h-3 text-[#06d6a0] mt-0.5 shrink-0" />
                  <p className="text-xs text-[#06d6a0]/50 italic">{app.insight}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="text-center mt-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <Link href="/demo" className="inline-flex items-center gap-2 px-6 py-3 bg-[#06d6a0] text-[#060612] font-semibold rounded-xl hover:bg-[#06d6a0]/90 transition-all glow-cyan">
            See Ambiguity Resolution In Action <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
