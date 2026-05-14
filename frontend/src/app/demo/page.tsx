"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, RotateCcw, Sparkles, Terminal, ArrowRight,
  BookOpen, GitBranch, Zap, CheckCircle2, Loader2, ChevronRight,
  AlertTriangle, Eye, Shield, Search
} from "lucide-react";

/* ---- Types ---- */
interface PipelineStep {
  stage: string; stage_name: string; description: string;
  input_text: string; output_text: string;
  rule_applied: string | null; rule_devanagari: string | null;
  details: Record<string, unknown> | null;
}
interface AIParallel {
  stage: string; ai_operation: string; ai_description: string; similarity: string;
}
interface SyntaxNode {
  id: string; label: string; role: string; parent_id: string | null;
}
interface ProcessResult {
  input_text: string; output_text: string; mode: string;
  steps: PipelineStep[]; ai_parallels: AIParallel[];
  syntax_tree: SyntaxNode[] | null;
  tokens: { text: string; role: string; meaning: string }[];
}

/* ---- Predefined examples focused on ambiguity ---- */
const EXAMPLES = [
  { label: "Verb Ambiguity: गम्", input: "गम्", mode: "conjugate", desc: "Resolve root → form ambiguity via explicit sūtra application", config: { tense: "present", person: "third", number: "singular" } },
  { label: "Structural Parse: रामः वनं गच्छति", input: "रामः वनं गच्छति", mode: "parse", desc: "Unambiguous role assignment via kāraka-vibhakti rules", config: {} },
  { label: "Sandhi Resolution: राम + अश्व", input: "राम + अश्व", mode: "sandhi", desc: "Deterministic junction rules eliminate combination ambiguity", config: {} },
];

const STAGE_ICONS: Record<string, typeof Zap> = {
  input_detection: Search,
  grammar_engine: BookOpen,
  morphological_transformation: Zap,
  syntax_analysis: GitBranch,
  output_generation: CheckCircle2,
};
const STAGE_COLORS: Record<string, string> = {
  input_detection: "#ff006e",
  grammar_engine: "#06d6a0",
  morphological_transformation: "#8338ec",
  syntax_analysis: "#3a86ff",
  output_generation: "#06d6a0",
};
const STAGE_LABELS: Record<string, string> = {
  input_detection: "Ambiguity Detection",
  grammar_engine: "Explainable Rule Execution",
  morphological_transformation: "Interpretable Transformation",
  syntax_analysis: "Structured Role Assignment",
  output_generation: "Verified Output",
};

export default function DemoPage() {
  const [inputText, setInputText] = useState("गम्");
  const [mode, setMode] = useState("conjugate");
  const [tense, setTense] = useState("present");
  const [person, setPerson] = useState("third");
  const [number, setNumber] = useState("singular");
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [error, setError] = useState("");

  const processText = useCallback(async () => {
    setProcessing(true); setResult(null); setCurrentStep(-1); setError("");
    try {
      const res = await fetch("http://localhost:8000/api/process", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, mode, tense, person, number }),
      });
      if (!res.ok) throw new Error("API error");
      const data: ProcessResult = await res.json();
      for (let i = 0; i < data.steps.length; i++) {
        setCurrentStep(i);
        await new Promise((r) => setTimeout(r, 900));
      }
      setResult(data); setCurrentStep(data.steps.length);
    } catch {
      setError("Backend not reachable. Ensure FastAPI is running on port 8000.");
    } finally { setProcessing(false); }
  }, [inputText, mode, tense, person, number]);

  const loadExample = (ex: typeof EXAMPLES[0]) => {
    setInputText(ex.input); setMode(ex.mode); setResult(null); setCurrentStep(-1);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#8338ec]/10 text-[#8338ec] border border-[#8338ec]/20 mb-4">
            Interpretable NLP Simulator
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Ambiguity Resolution Pipeline
          </h1>
          <p className="text-white/40 max-w-2xl mx-auto">
            Input ambiguous text → watch Pāṇini&apos;s rules resolve it through an
            <span className="text-[#06d6a0]"> explainable, step-by-step pipeline</span> with
            AI comparison at every stage
          </p>
        </motion.div>

        {/* How it works banner */}
        <motion.div className="glass-card rounded-xl p-4 mb-8 flex flex-wrap items-center justify-center gap-4 text-xs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 text-[#ff006e]" />
            <span className="text-white/50">Ambiguous Input</span>
          </div>
          <ArrowRight className="w-3 h-3 text-white/20" />
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-[#ff006e]" />
            <span className="text-white/50">Ambiguity Detection</span>
          </div>
          <ArrowRight className="w-3 h-3 text-white/20" />
          <div className="flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-[#06d6a0]" />
            <span className="text-white/50">Rule Processing</span>
          </div>
          <ArrowRight className="w-3 h-3 text-white/20" />
          <div className="flex items-center gap-2">
            <GitBranch className="w-3.5 h-3.5 text-[#3a86ff]" />
            <span className="text-white/50">Dependency Analysis</span>
          </div>
          <ArrowRight className="w-3 h-3 text-white/20" />
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-[#06d6a0]" />
            <span className="text-white/50">Structured Output</span>
          </div>
        </motion.div>

        {/* Example buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {EXAMPLES.map((ex) => (
            <button key={ex.label} onClick={() => loadExample(ex)}
              className="glass-card px-4 py-2 rounded-xl text-sm text-white/70 hover:text-white hover:border-[#06d6a0]/30 transition-all flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-[#06d6a0]" />
              {ex.label}
              <span className="text-white/25 text-xs hidden sm:inline">— {ex.desc}</span>
            </button>
          ))}
        </div>

        {/* Input Panel */}
        <motion.div className="glass-card rounded-2xl p-6 mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-white/50 mb-2 block">Sanskrit Input (potentially ambiguous)</label>
              <input value={inputText} onChange={(e) => setInputText(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-lg focus:outline-none focus:border-[#06d6a0]/50 transition-colors"
                placeholder="Enter Sanskrit root or sentence..." />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-white/50 mb-2 block">Processing Mode</label>
                <select value={mode} onChange={(e) => setMode(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-[#06d6a0]/50">
                  <option value="conjugate">Verb Conjugation</option>
                  <option value="parse">Sentence Analysis</option>
                  <option value="sandhi">Sandhi Resolution</option>
                </select>
              </div>
              {mode === "conjugate" && (<>
                <div>
                  <label className="text-sm text-white/50 mb-2 block">Tense</label>
                  <select value={tense} onChange={(e) => setTense(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-[#06d6a0]/50">
                    <option value="present">Present (लट्)</option><option value="past">Past (लङ्)</option><option value="future">Future (लृट्)</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-white/50 mb-2 block">Person</label>
                  <select value={person} onChange={(e) => setPerson(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-[#06d6a0]/50">
                    <option value="third">Third (प्रथम)</option><option value="second">Second (मध्यम)</option><option value="first">First (उत्तम)</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-white/50 mb-2 block">Number</label>
                  <select value={number} onChange={(e) => setNumber(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-[#06d6a0]/50">
                    <option value="singular">Singular (एक)</option><option value="dual">Dual (द्वि)</option><option value="plural">Plural (बहु)</option>
                  </select>
                </div>
              </>)}
            </div>
          </div>
          <div className="flex justify-center mt-6 gap-3">
            <button onClick={processText} disabled={processing || !inputText}
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#06d6a0] text-[#060612] font-semibold rounded-xl hover:bg-[#06d6a0]/90 transition-all glow-cyan disabled:opacity-40 disabled:cursor-not-allowed">
              {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              {processing ? "Resolving Ambiguity..." : "Process & Resolve"}
            </button>
            <button onClick={() => { setResult(null); setCurrentStep(-1); setError(""); }}
              className="inline-flex items-center gap-2 px-4 py-3 border border-white/10 text-white/60 rounded-xl hover:bg-white/5 transition-all">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
          {error && <p className="text-red-400 text-sm text-center mt-4">{error}</p>}
        </motion.div>

        {/* Processing Pipeline & AI Parallel */}
        <AnimatePresence>
          {(currentStep >= 0 || result) && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {/* Sanskrit — Interpretable Pipeline */}
                <div>
                  <h3 className="text-lg font-semibold text-[#06d6a0] mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5" /> Interpretable Grammar Pipeline
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#06d6a0]/10 text-[#06d6a0]/60 ml-auto">EXPLAINABLE</span>
                  </h3>
                  <div className="space-y-3">
                    {(result?.steps || []).map((step, i) => {
                      const Icon = STAGE_ICONS[step.stage] || Zap;
                      const color = STAGE_COLORS[step.stage] || "#06d6a0";
                      const stageLabel = STAGE_LABELS[step.stage] || step.stage;
                      const isActive = i <= currentStep;
                      return (
                        <motion.div key={i} initial={{ opacity: 0, x: -20 }}
                          animate={isActive ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.15, duration: 0.4 }}
                          className="glass-card rounded-xl p-4" style={{ borderColor: isActive ? `${color}30` : undefined }}>
                          <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg" style={{ background: `${color}15` }}>
                              <Icon className="w-4 h-4" style={{ color }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-white">{step.stage_name}</span>
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-white/25">{stageLabel}</span>
                              </div>
                              <div className="text-xs text-white/40 mt-1">{step.description}</div>
                              {step.rule_applied && (
                                <div className="flex items-center gap-1 mt-2">
                                  <Terminal className="w-3 h-3 text-white/20" />
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-[#06d6a0]/60 font-mono">{step.rule_applied}</span>
                                </div>
                              )}
                              {step.output_text && step.output_text !== step.input_text && (
                                <div className="flex items-center gap-2 mt-2 text-xs">
                                  <span className="text-white/30">{step.input_text}</span>
                                  <ArrowRight className="w-3 h-3 text-white/20" />
                                  <span className="font-medium" style={{ color }}>{step.output_text}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* AI Comparison — Black-box vs Interpretable */}
                <div>
                  <h3 className="text-lg font-semibold text-[#ff006e] mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" /> Black-Box NLP Comparison
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ff006e]/10 text-[#ff006e]/60 ml-auto">OPAQUE</span>
                  </h3>
                  <div className="space-y-3">
                    {(result?.ai_parallels || []).map((p, i) => {
                      const isActive = i <= currentStep;
                      return (
                        <motion.div key={i} initial={{ opacity: 0, x: 20 }}
                          animate={isActive ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.15 + 0.1, duration: 0.4 }}
                          className="glass-card rounded-xl p-4 border-[#ff006e]/5">
                          <div className="text-sm font-medium text-[#ff006e]">{p.ai_operation}</div>
                          <div className="text-xs text-white/40 mt-1">{p.ai_description}</div>
                          <div className="border-t border-white/5 mt-3 pt-2">
                            <div className="text-[10px] text-[#06d6a0]/70 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              <span className="font-medium">Pāṇini&apos;s solution:</span> {p.similarity}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Final Result */}
              {result && currentStep >= result.steps.length && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-6 glow-cyan">
                  <div className="text-center">
                    <CheckCircle2 className="w-8 h-8 text-[#06d6a0] mx-auto mb-3" />
                    <div className="text-sm text-white/40 mb-1">Unambiguous Structured Result</div>
                    <div className="text-3xl font-bold text-[#06d6a0] mb-2">{result.output_text}</div>
                    <div className="text-sm text-white/30">{result.input_text} → {result.output_text}</div>
                    <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06d6a0]/10 text-[10px] text-[#06d6a0]">
                      <Eye className="w-3 h-3" /> Every step fully traceable • {result.steps.length} rules cited
                    </div>
                  </div>

                  {/* Syntax Tree */}
                  {result.syntax_tree && result.syntax_tree.length > 0 && (
                    <div className="mt-8">
                      <h4 className="text-sm font-medium text-white/50 mb-4 text-center flex items-center justify-center gap-2">
                        <GitBranch className="w-4 h-4" /> Dependency Structure (Unambiguous)
                      </h4>
                      <div className="flex flex-col items-center gap-4">
                        <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium">
                          {result.syntax_tree[0]?.label}
                        </div>
                        <div className="w-0.5 h-6 bg-white/10" />
                        <div className="flex flex-wrap justify-center gap-4">
                          {result.syntax_tree.filter(n => n.parent_id === "root").map((node) => {
                            const roleColors: Record<string, string> = { subject: "#06d6a0", verb: "#8338ec", object: "#3a86ff" };
                            const c = roleColors[node.role] || "#fff";
                            return (
                              <motion.div key={node.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-1">
                                <div className="w-0.5 h-4 bg-white/10" />
                                <div className="px-4 py-2 rounded-xl border text-sm font-medium" style={{ borderColor: `${c}40`, color: c, background: `${c}10` }}>
                                  {node.label}
                                </div>
                                <span className="text-[10px] text-white/30 uppercase tracking-wider">{node.role} (kāraka)</span>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tokens */}
                  {result.tokens.length > 0 && (
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                      {result.tokens.map((t, i) => (
                        <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">
                          {t.text} <span className="text-white/25">({t.role})</span>
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
