"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Search,
  Filter,
  Table,
  CheckCircle,
  BarChart3,
  FileDown,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Plus,
  X,
  Check,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  Bot,
  Loader2,
  BookOpen,
  Database,
  Zap,
  FlaskConical,
} from "lucide-react";

// PRISMA Steps
const STEPS = [
  { id: 1, name: "Protocol", icon: FileText, description: "Define your review" },
  { id: 2, name: "Search", icon: Search, description: "Build search strategy" },
  { id: 3, name: "Screening", icon: Filter, description: "Screen papers" },
  { id: 4, name: "Extraction", icon: Table, description: "Extract data" },
  { id: 5, name: "Quality", icon: CheckCircle, description: "Assess quality" },
  { id: 6, name: "Synthesis", icon: BarChart3, description: "Analyze results" },
  { id: 7, name: "Report", icon: FileDown, description: "Generate report" },
];

export default function PRISMALab() {
  const [currentStep, setCurrentStep] = useState(1);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarCollapsed ? "w-20" : "w-64"
        } bg-white border-r border-gray-200 flex flex-col transition-all duration-300`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h1 className="font-bold text-gray-900">PRISMA Lab</h1>
                <p className="text-xs text-gray-500">by Areen</p>
              </div>
            )}
          </div>
        </div>

        {/* Steps */}
        <nav className="flex-1 p-3 space-y-1">
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? "bg-primary-50 text-primary-700"
                    : isCompleted
                    ? "text-gray-600 hover:bg-gray-50"
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isActive
                      ? "bg-primary-600 text-white"
                      : isCompleted
                      ? "bg-primary-100 text-primary-600"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                {!sidebarCollapsed && (
                  <div className="text-left">
                    <p className={`text-sm font-medium ${isActive ? "text-primary-700" : ""}`}>
                      {step.name}
                    </p>
                    <p className="text-xs text-gray-500">{step.description}</p>
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Collapse button */}
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm">Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {STEPS[currentStep - 1].name}
              </h2>
              <p className="text-sm text-gray-500">
                Step {currentStep} of {STEPS.length} -{" "}
                {STEPS[currentStep - 1].description}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                Save Draft
              </button>
              <button className="px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI Assist
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-600 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
            />
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {currentStep === 1 && <ProtocolStep />}
              {currentStep === 2 && <SearchStep />}
              {currentStep === 3 && <ScreeningStep />}
              {currentStep === 4 && <ExtractionStep />}
              {currentStep === 5 && <QualityStep />}
              {currentStep === 6 && <SynthesisStep />}
              {currentStep === 7 && <ReportStep />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        <footer className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              onClick={() => setCurrentStep(Math.min(STEPS.length, currentStep + 1))}
              disabled={currentStep === STEPS.length}
              className="px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

// Step 1: Protocol Setup
function ProtocolStep() {
  const [pico, setPico] = useState({
    population: "",
    intervention: "",
    comparison: "",
    outcomes: "",
  });

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Research Question */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Research Question</h3>
        <textarea
          className="w-full h-24 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          placeholder="What is the effectiveness of [intervention] for [population] compared to [comparison]?"
        />
        <div className="mt-3 flex items-center gap-2 text-sm text-primary-600">
          <Sparkles className="w-4 h-4" />
          <button className="hover:underline">AI: Help me formulate my research question</button>
        </div>
      </div>

      {/* PICO Framework */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">PICO Framework</h3>
          <button className="text-sm text-primary-600 hover:underline flex items-center gap-1">
            <Bot className="w-4 h-4" />
            Auto-extract from question
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { key: "population", label: "Population", placeholder: "e.g., Adults with Type 2 Diabetes" },
            { key: "intervention", label: "Intervention", placeholder: "e.g., GLP-1 receptor agonists" },
            { key: "comparison", label: "Comparison", placeholder: "e.g., Placebo or standard care" },
            { key: "outcomes", label: "Outcomes", placeholder: "e.g., HbA1c reduction, weight loss" },
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-primary-100 text-primary-700 text-xs font-bold mr-2">
                  {field.label[0]}
                </span>
                {field.label}
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder={field.placeholder}
                value={pico[field.key as keyof typeof pico]}
                onChange={(e) => setPico({ ...pico, [field.key]: e.target.value })}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Eligibility Criteria */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Eligibility Criteria</h3>

        <div className="grid grid-cols-2 gap-6">
          {/* Inclusion */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500" />
              Inclusion Criteria
            </h4>
            <div className="space-y-2">
              {["Randomized controlled trials", "Adult participants (18+ years)", "Published 2020-2024", "English language"].map(
                (item) => (
                  <label key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <input type="checkbox" defaultChecked className="rounded text-primary-600" />
                    {item}
                  </label>
                )
              )}
              <button className="text-sm text-primary-600 hover:underline flex items-center gap-1 mt-2">
                <Plus className="w-4 h-4" />
                Add criterion
              </button>
            </div>
          </div>

          {/* Exclusion */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
              <X className="w-4 h-4 text-red-500" />
              Exclusion Criteria
            </h4>
            <div className="space-y-2">
              {["Case reports", "Animal studies", "Conference abstracts only", "Non-peer reviewed"].map((item) => (
                <label key={item} className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" defaultChecked className="rounded text-primary-600" />
                  {item}
                </label>
              ))}
              <button className="text-sm text-primary-600 hover:underline flex items-center gap-1 mt-2">
                <Plus className="w-4 h-4" />
                Add criterion
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Step 2: Search Strategy Builder
function SearchStep() {
  const [databases, setDatabases] = useState(["pubmed", "cochrane"]);
  const [meshTerms] = useState([
    { term: "Diabetes Mellitus, Type 2", tree: "C18.452.394.750.149" },
    { term: "GLP-1 Receptor Agonists", tree: "D27.505.696.399.472.390" },
    { term: "Hypoglycemic Agents", tree: "D27.505.954.411" },
  ]);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Database Selection */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Databases</h3>
        <div className="flex flex-wrap gap-3">
          {[
            { id: "pubmed", name: "PubMed", color: "blue" },
            { id: "cochrane", name: "Cochrane Library", color: "orange" },
            { id: "embase", name: "Embase", color: "green" },
            { id: "cinahl", name: "CINAHL", color: "purple" },
            { id: "web_of_science", name: "Web of Science", color: "red" },
          ].map((db) => (
            <button
              key={db.id}
              onClick={() =>
                setDatabases(
                  databases.includes(db.id)
                    ? databases.filter((d) => d !== db.id)
                    : [...databases, db.id]
                )
              }
              className={`px-4 py-2 rounded-lg border-2 transition-all flex items-center gap-2 ${
                databases.includes(db.id)
                  ? "border-primary-500 bg-primary-50 text-primary-700"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Database className="w-4 h-4" />
              {db.name}
              {databases.includes(db.id) && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      {/* Search Builder */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Search Query Builder</h3>
          <button className="text-sm text-primary-600 hover:underline flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            AI: Suggest search terms
          </button>
        </div>

        <div className="space-y-4">
          {/* Population terms */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Population Terms
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                defaultValue='"Type 2 Diabetes" OR "T2DM" OR "Diabetes Mellitus, Type 2"[MeSH]'
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Diabetes Mellitus, Type 2", "T2DM", "Type 2 Diabetes"].map((term) => (
                <span
                  key={term}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                >
                  {term}
                  <X className="w-3 h-3 cursor-pointer hover:text-blue-900" />
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded text-sm font-medium">AND</span>
          </div>

          {/* Intervention terms */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Intervention Terms
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                defaultValue='"GLP-1" OR "semaglutide" OR "Ozempic" OR "liraglutide"'
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {["GLP-1", "semaglutide", "Ozempic", "liraglutide", "Wegovy"].map((term) => (
                <span
                  key={term}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs"
                >
                  {term}
                  <X className="w-3 h-3 cursor-pointer hover:text-green-900" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* MeSH Suggestions */}
        <div className="mt-6 p-4 border border-primary-200 bg-primary-50 rounded-lg">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-primary-600" />
            <h4 className="font-medium text-primary-900">AI-Suggested MeSH Terms</h4>
          </div>
          <div className="space-y-2">
            {meshTerms.map((mesh) => (
              <div
                key={mesh.term}
                className="flex items-center justify-between p-2 bg-white rounded border border-primary-100"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{mesh.term}</p>
                  <p className="text-xs text-gray-500">Tree: {mesh.tree}</p>
                </div>
                <button className="px-3 py-1 text-xs bg-primary-600 text-white rounded hover:bg-primary-700">
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search Preview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Search Preview</h3>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Estimated results:</span>
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full font-semibold">
              1,247 papers
            </span>
          </div>
        </div>
        <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg text-sm overflow-x-auto">
{`(("Type 2 Diabetes" OR "T2DM" OR "Diabetes Mellitus, Type 2"[MeSH])
AND
("GLP-1" OR "semaglutide" OR "Ozempic" OR "liraglutide" OR "GLP-1 Receptor Agonists"[MeSH])
AND
("randomized controlled trial"[pt] OR "controlled clinical trial"[pt])
AND
(2020:2024[pdat])
AND
(English[lang]))`}
        </pre>
        <div className="mt-4 flex gap-3">
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2">
            <Search className="w-4 h-4" />
            Run Search
          </button>
          <button className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">
            Export Strategy
          </button>
        </div>
      </div>
    </div>
  );
}

// Step 3: Screening
function ScreeningStep() {
  const [screeningMode, setScreeningMode] = useState<"ai" | "manual">("ai");
  const [currentPaper, setCurrentPaper] = useState(0);

  const papers = [
    {
      id: 1,
      title: "Efficacy and safety of semaglutide compared with placebo in adults with type 2 diabetes",
      authors: "Smith J, Johnson K, Williams L et al.",
      journal: "The Lancet Diabetes & Endocrinology",
      year: 2023,
      aiDecision: "include",
      confidence: 98,
      reasons: ["RCT design", "Adult population with T2DM", "Semaglutide intervention", "Published 2023"],
    },
    {
      id: 2,
      title: "GLP-1 receptor agonists in adolescents with obesity: a systematic review",
      authors: "Chen M, Lee S, Park J",
      journal: "Pediatric Obesity",
      year: 2022,
      aiDecision: "exclude",
      confidence: 95,
      reasons: ["Systematic review (not RCT)", "Pediatric population"],
    },
    {
      id: 3,
      title: "Comparative effectiveness of GLP-1 agonists and SGLT2 inhibitors",
      authors: "Brown A, Davis R, Miller T",
      journal: "Diabetes Care",
      year: 2023,
      aiDecision: "uncertain",
      confidence: 67,
      reasons: ["Comparative study - unclear if RCT", "Needs full-text review"],
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Screening Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Papers", value: "1,247", color: "gray" },
          { label: "AI Included", value: "187", color: "green" },
          { label: "Needs Review", value: "89", color: "yellow" },
          { label: "AI Excluded", value: "971", color: "red" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Screening Progress</h3>
            <p className="text-sm text-gray-500">AI has screened all papers. 89 need your review.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setScreeningMode("ai")}
              className={`px-4 py-2 rounded-lg text-sm ${
                screeningMode === "ai" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              <Bot className="w-4 h-4 inline mr-2" />
              AI Decisions
            </button>
            <button
              onClick={() => setScreeningMode("manual")}
              className={`px-4 py-2 rounded-lg text-sm ${
                screeningMode === "manual" ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-600"
              }`}
            >
              Review Uncertain
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-4 bg-gray-100 rounded-full overflow-hidden flex">
          <div className="h-full bg-green-500" style={{ width: "15%" }} />
          <div className="h-full bg-yellow-500" style={{ width: "7%" }} />
          <div className="h-full bg-red-300" style={{ width: "78%" }} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>Include (15%)</span>
          <span>Review (7%)</span>
          <span>Exclude (78%)</span>
        </div>
      </div>

      {/* Paper Review Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-500">
            Reviewing {currentPaper + 1} of {papers.length} uncertain papers
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPaper(Math.max(0, currentPaper - 1))}
              disabled={currentPaper === 0}
              className="p-1 hover:bg-gray-200 rounded disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentPaper(Math.min(papers.length - 1, currentPaper + 1))}
              disabled={currentPaper === papers.length - 1}
              className="p-1 hover:bg-gray-200 rounded disabled:opacity-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex gap-6">
            {/* Paper Info */}
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                {papers[currentPaper].title}
              </h4>
              <p className="text-sm text-gray-600 mb-1">{papers[currentPaper].authors}</p>
              <p className="text-sm text-gray-500">
                {papers[currentPaper].journal} ({papers[currentPaper].year})
              </p>

              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h5 className="text-sm font-medium text-gray-700 mb-2">Abstract</h5>
                <p className="text-sm text-gray-600">
                  Background: GLP-1 receptor agonists have emerged as effective treatments for type 2 diabetes.
                  This randomized, double-blind, placebo-controlled trial evaluated the efficacy and safety of
                  semaglutide in adults with type 2 diabetes inadequately controlled with metformin...
                </p>
              </div>
            </div>

            {/* AI Assessment */}
            <div className="w-80">
              <div
                className={`p-4 rounded-lg border-2 ${
                  papers[currentPaper].aiDecision === "include"
                    ? "border-green-200 bg-green-50"
                    : papers[currentPaper].aiDecision === "exclude"
                    ? "border-red-200 bg-red-50"
                    : "border-yellow-200 bg-yellow-50"
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Bot className="w-5 h-5 text-primary-600" />
                  <span className="font-medium">AI Assessment</span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      papers[currentPaper].aiDecision === "include"
                        ? "bg-green-200 text-green-800"
                        : papers[currentPaper].aiDecision === "exclude"
                        ? "bg-red-200 text-red-800"
                        : "bg-yellow-200 text-yellow-800"
                    }`}
                  >
                    {papers[currentPaper].aiDecision.toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-500">
                    {papers[currentPaper].confidence}% confidence
                  </span>
                </div>

                <div className="space-y-2">
                  {papers[currentPaper].reasons.map((reason, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      {papers[currentPaper].aiDecision === "include" ? (
                        <Check className="w-4 h-4 text-green-600 mt-0.5" />
                      ) : papers[currentPaper].aiDecision === "exclude" ? (
                        <X className="w-4 h-4 text-red-600 mt-0.5" />
                      ) : (
                        <HelpCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                      )}
                      <span className="text-gray-700">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decision Buttons */}
              <div className="mt-4 space-y-2">
                <button className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" />
                  Include
                </button>
                <button className="w-full py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2">
                  <X className="w-5 h-5" />
                  Exclude
                </button>
                <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  View Full Text
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Step 4: Data Extraction
function ExtractionStep() {
  return (
    <div className="p-6 space-y-6">
      {/* Extraction Template */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Extraction Template</h3>
          <button className="text-sm text-primary-600 hover:underline flex items-center gap-1">
            <Plus className="w-4 h-4" />
            Add Field
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            "Study ID",
            "First Author",
            "Year",
            "Country",
            "Study Design",
            "Sample Size",
            "Population",
            "Intervention",
            "Comparator",
            "Primary Outcome",
            "Follow-up Duration",
            "Funding Source",
          ].map((field) => (
            <div key={field} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
              <input type="checkbox" defaultChecked className="rounded text-primary-600" />
              <span className="text-sm text-gray-700">{field}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Extracted Data Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Extracted Data</h3>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-1">
              <Sparkles className="w-4 h-4" />
              AI Extract All
            </button>
            <button className="px-3 py-1.5 text-sm border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">
              Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {["Study", "Year", "N", "Intervention", "Comparator", "Primary Outcome", "Effect Size"].map(
                  (header) => (
                    <th key={header} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      {header}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                {
                  study: "Smith et al.",
                  year: "2023",
                  n: "500",
                  intervention: "Semaglutide 2.4mg",
                  comparator: "Placebo",
                  outcome: "HbA1c change",
                  effect: "-1.5% (95% CI: -1.8, -1.2)",
                },
                {
                  study: "Johnson et al.",
                  year: "2022",
                  n: "320",
                  intervention: "Semaglutide 1.0mg",
                  comparator: "Placebo",
                  outcome: "HbA1c change",
                  effect: "-1.2% (95% CI: -1.5, -0.9)",
                },
                {
                  study: "Williams et al.",
                  year: "2023",
                  n: "750",
                  intervention: "Semaglutide 2.4mg",
                  comparator: "Liraglutide",
                  outcome: "Weight loss",
                  effect: "-5.3kg (95% CI: -6.1, -4.5)",
                },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{row.study}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{row.year}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{row.n}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{row.intervention}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{row.comparator}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{row.outcome}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{row.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Step 5: Quality Assessment
function QualityStep() {
  const domains = [
    { name: "Random sequence generation", rating: "low" },
    { name: "Allocation concealment", rating: "low" },
    { name: "Blinding of participants", rating: "low" },
    { name: "Blinding of outcome assessment", rating: "unclear" },
    { name: "Incomplete outcome data", rating: "low" },
    { name: "Selective reporting", rating: "high" },
    { name: "Other bias", rating: "low" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Risk of Bias Tool Selection */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Assessment Tool</h3>
        <div className="flex gap-3">
          {[
            { id: "rob2", name: "Cochrane RoB 2.0", selected: true },
            { id: "robins", name: "ROBINS-I", selected: false },
            { id: "newcastle", name: "Newcastle-Ottawa", selected: false },
          ].map((tool) => (
            <button
              key={tool.id}
              className={`px-4 py-2 rounded-lg border-2 transition-all ${
                tool.selected
                  ? "border-primary-500 bg-primary-50 text-primary-700"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {tool.name}
            </button>
          ))}
        </div>
      </div>

      {/* Risk of Bias Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Risk of Bias Summary</h3>
          <button className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            AI Assess All
          </button>
        </div>

        {/* Traffic Light Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Study</th>
                {domains.map((d) => (
                  <th key={d.name} className="px-2 py-3 text-center">
                    <div className="w-8 h-8 mx-auto flex items-center justify-center" title={d.name}>
                      <span className="text-xs text-gray-500">{d.name.substring(0, 2)}</span>
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Overall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {["Smith 2023", "Johnson 2022", "Williams 2023"].map((study) => (
                <tr key={study}>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{study}</td>
                  {domains.map((d, i) => (
                    <td key={i} className="px-2 py-3 text-center">
                      <div
                        className={`w-6 h-6 mx-auto rounded-full ${
                          d.rating === "low"
                            ? "bg-green-500"
                            : d.rating === "unclear"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      />
                    </td>
                  ))}
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm font-medium">
                      Some concerns
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500" />
            <span className="text-gray-600">Low risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-500" />
            <span className="text-gray-600">Some concerns</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500" />
            <span className="text-gray-600">High risk</span>
          </div>
        </div>
      </div>

      {/* GRADE Assessment */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">GRADE Evidence Quality</h3>
        <div className="space-y-3">
          {[
            { outcome: "HbA1c reduction", quality: "High", icon: "+++" },
            { outcome: "Weight loss", quality: "Moderate", icon: "++" },
            { outcome: "Adverse events", quality: "Low", icon: "+" },
          ].map((item) => (
            <div key={item.outcome} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-900">{item.outcome}</span>
              <div className="flex items-center gap-2">
                <span className="text-lg">{item.icon}</span>
                <span
                  className={`px-2 py-1 rounded text-sm font-medium ${
                    item.quality === "High"
                      ? "bg-green-100 text-green-800"
                      : item.quality === "Moderate"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-orange-100 text-orange-800"
                  }`}
                >
                  {item.quality}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Step 6: Synthesis
function SynthesisStep() {
  return (
    <div className="p-6 space-y-6">
      {/* Forest Plot */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Forest Plot - HbA1c Change</h3>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">
              Configure
            </button>
            <button className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700">
              Download PNG
            </button>
          </div>
        </div>

        {/* Simplified Forest Plot Visualization */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="space-y-4">
            {/* Header */}
            <div className="grid grid-cols-12 gap-2 text-xs font-medium text-gray-500 border-b pb-2">
              <div className="col-span-3">Study</div>
              <div className="col-span-6 text-center">Effect Size (95% CI)</div>
              <div className="col-span-2 text-right">Weight</div>
              <div className="col-span-1 text-right">MD</div>
            </div>

            {/* Studies */}
            {[
              { study: "Smith 2023", weight: 35, md: -1.5, ci: [-1.8, -1.2], pos: 30 },
              { study: "Johnson 2022", weight: 25, md: -1.2, ci: [-1.5, -0.9], pos: 40 },
              { study: "Williams 2023", weight: 40, md: -1.4, ci: [-1.6, -1.2], pos: 35 },
            ].map((item) => (
              <div key={item.study} className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-3 text-sm text-gray-900">{item.study}</div>
                <div className="col-span-6 relative h-6">
                  {/* CI line */}
                  <div className="absolute top-1/2 -translate-y-1/2 h-0.5 bg-gray-400"
                       style={{ left: `${item.pos - 15}%`, width: '30%' }} />
                  {/* Point estimate */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-primary-600 rounded-full"
                    style={{ left: `${item.pos}%` }}
                  />
                  {/* Center line */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300" />
                </div>
                <div className="col-span-2 text-right text-sm text-gray-600">{item.weight}%</div>
                <div className="col-span-1 text-right text-sm font-medium text-gray-900">{item.md}</div>
              </div>
            ))}

            {/* Summary diamond */}
            <div className="grid grid-cols-12 gap-2 items-center border-t pt-2 mt-2">
              <div className="col-span-3 text-sm font-semibold text-gray-900">Overall</div>
              <div className="col-span-6 relative h-6">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300" />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary-600 rotate-45"
                  style={{ left: '32%' }}
                />
              </div>
              <div className="col-span-2 text-right text-sm text-gray-600">100%</div>
              <div className="col-span-1 text-right text-sm font-bold text-primary-600">-1.38</div>
            </div>
          </div>

          <div className="mt-4 text-center text-xs text-gray-500">
            Favors Treatment ← → Favors Control
          </div>
        </div>

        {/* Heterogeneity Stats */}
        <div className="mt-4 flex items-center gap-6 text-sm">
          <span className="text-gray-600">I² = 23% (low heterogeneity)</span>
          <span className="text-gray-600">Q = 2.6, p = 0.27</span>
          <span className="text-gray-600">τ² = 0.01</span>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Pooled Effect</h4>
          <p className="text-2xl font-bold text-gray-900">-1.38%</p>
          <p className="text-sm text-gray-500">95% CI: -1.52, -1.24</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Total Participants</h4>
          <p className="text-2xl font-bold text-gray-900">1,570</p>
          <p className="text-sm text-gray-500">Across 3 studies</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Statistical Significance</h4>
          <p className="text-2xl font-bold text-green-600">p &lt; 0.001</p>
          <p className="text-sm text-gray-500">Highly significant</p>
        </div>
      </div>
    </div>
  );
}

// Step 7: Report Generation
function ReportStep() {
  return (
    <div className="p-6 space-y-6">
      {/* PRISMA Flow Diagram */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">PRISMA Flow Diagram</h3>
          <button className="px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            Download SVG
          </button>
        </div>

        {/* Flow Diagram */}
        <div className="flex flex-col items-center space-y-4">
          {/* Identification */}
          <div className="text-center">
            <div className="inline-block px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-2">
              Identification
            </div>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 w-80">
              <p className="font-semibold text-gray-900">Records identified</p>
              <p className="text-2xl font-bold text-blue-600">1,247</p>
              <p className="text-sm text-gray-500">PubMed (892) + Cochrane (355)</p>
            </div>
          </div>

          <ArrowRight className="w-6 h-6 text-gray-400 rotate-90" />

          {/* Screening */}
          <div className="flex items-start gap-8">
            <div className="text-center">
              <div className="inline-block px-4 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium mb-2">
                Screening
              </div>
              <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 w-64">
                <p className="font-semibold text-gray-900">Records screened</p>
                <p className="text-2xl font-bold text-yellow-600">1,089</p>
              </div>
            </div>
            <div className="pt-8">
              <ArrowRight className="w-6 h-6 text-gray-400" />
            </div>
            <div className="pt-8">
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 w-64">
                <p className="font-semibold text-gray-900">Records excluded</p>
                <p className="text-2xl font-bold text-red-600">971</p>
                <p className="text-xs text-gray-500 mt-1">Duplicates: 158</p>
              </div>
            </div>
          </div>

          <ArrowRight className="w-6 h-6 text-gray-400 rotate-90" />

          {/* Eligibility */}
          <div className="flex items-start gap-8">
            <div className="text-center">
              <div className="inline-block px-4 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-2">
                Eligibility
              </div>
              <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4 w-64">
                <p className="font-semibold text-gray-900">Full-text assessed</p>
                <p className="text-2xl font-bold text-orange-600">118</p>
              </div>
            </div>
            <div className="pt-8">
              <ArrowRight className="w-6 h-6 text-gray-400" />
            </div>
            <div className="pt-8">
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 w-64">
                <p className="font-semibold text-gray-900">Full-text excluded</p>
                <p className="text-2xl font-bold text-red-600">103</p>
                <p className="text-xs text-gray-500 mt-1">
                  Wrong outcome: 45<br />
                  Wrong population: 32<br />
                  Not RCT: 26
                </p>
              </div>
            </div>
          </div>

          <ArrowRight className="w-6 h-6 text-gray-400 rotate-90" />

          {/* Included */}
          <div className="text-center">
            <div className="inline-block px-4 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-2">
              Included
            </div>
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 w-80">
              <p className="font-semibold text-gray-900">Studies included in review</p>
              <p className="text-3xl font-bold text-green-600">15</p>
              <p className="text-sm text-gray-500">In quantitative synthesis (meta-analysis)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Report</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { format: "PDF Report", icon: FileDown, desc: "Full formatted report" },
            { format: "Word Document", icon: FileText, desc: "Editable document" },
            { format: "PRISMA Checklist", icon: CheckCircle, desc: "Completed checklist" },
            { format: "Data Package", icon: Database, desc: "All extracted data" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.format}
                className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all text-left"
              >
                <Icon className="w-8 h-8 text-primary-600 mb-2" />
                <p className="font-medium text-gray-900">{item.format}</p>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Register Review */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-1">Register Your Review</h3>
            <p className="text-primary-100">
              Export your protocol to PROSPERO for registration
            </p>
          </div>
          <button className="px-4 py-2 bg-white text-primary-700 rounded-lg font-medium hover:bg-primary-50">
            Export to PROSPERO
          </button>
        </div>
      </div>
    </div>
  );
}
