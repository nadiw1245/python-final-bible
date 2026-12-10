import { useState } from 'react';
import { ArrowRight, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { InteractiveVisualizer } from './InteractiveVisualizers';
import { AlgoMasterStage } from './AlgoMasterStage';
import type { VisualizerId } from '../data/types';

interface HomepageLiveDemoProps {
  onOpenChapter: (chapterId: number) => void;
}

type DemoTabKey = 'algo-cinema' | VisualizerId;

const DEMO_TABS: { id: DemoTabKey; label: string; chapterId: number; caption: string }[] = [
  {
    id: 'algo-cinema',
    label: '3D Code Simulation Cinema',
    chapterId: 14,
    caption: 'Step through Binary Search, Move Zeroes, Bubble Sort & Two-Sum with 3D lifted pointers, custom inputs & fullscreen split view.',
  },
  {
    id: 'bigo-curves',
    label: 'Big-O Growth Curve',
    chapterId: 19,
    caption: 'Drag n to see why O(1) hash maps crush O(n^2) loops at scale.',
  },
  {
    id: 'asyncio-race',
    label: 'Sync vs Asyncio Race',
    chapterId: 20,
    caption: 'Race 3 concurrent LLM/API calls on the Python event loop.',
  },
  {
    id: 'string-slicer',
    label: 'String Index & Slicer',
    chapterId: 7,
    caption: 'Master positive and negative Python slicing visually in seconds.',
  },
];

export function HomepageLiveDemo({ onOpenChapter }: HomepageLiveDemoProps) {
  const [active, setActive] = useState(DEMO_TABS[0]);

  return (
    <section
      id="live-demo-stage"
      className="bg-[#FBFCFE] border-b border-slate-200/80 py-14 sm:py-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Heading + Horizontal Lab Switcher */}
        <div className="space-y-4">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1220]">
              Do not just read Python. Simulate every line live.
            </h2>
            <p className="text-base text-slate-600">
              Watch 3D array pointers lift and highlight in sync with real Python code, edit custom inputs, or click Simulate inside any quiz or editor.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {DEMO_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab)}
                className={`btn-quest px-4 py-2 text-xs sm:text-sm rounded-xl whitespace-nowrap ${
                  active.id === tab.id ? 'btn-quest-cobalt' : 'btn-quest-white'
                }`}
              >
                {tab.id === 'algo-cinema' && <Layers className="w-4 h-4" />}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Interactive Lab Directly on Landing Page */}
        <div className="space-y-3">
          {active.id === 'algo-cinema' ? (
            <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <AlgoMasterStage defaultAlgo="binary-search" allowAlgoSwitch />
            </div>
          ) : (
            <InteractiveVisualizer id={active.id} />
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-sm font-medium text-slate-600">{active.caption}</span>
            <button
              type="button"
              onClick={() => onOpenChapter(active.chapterId)}
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#1D5B8A] hover:text-[#133E5F] cursor-pointer"
            >
              Open full Chapter {active.chapterId} lesson
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean 3-Column Architectural Feature Pillars */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1D5B8A] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B1220]">3D Synchronized Code Cinema</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every code block, quiz question, and mock exam trace includes a live step-by-step simulator showing 3D memory cubes, pointers, variables, and stdout.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B1220]">In-Browser Python 3 Grader</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Full WebAssembly Python 3 runtime right in your tab with automated unit-test grading, interactive input queues, and virtual text files.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B1220]">Zero to Principal + Exam Ready</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Spans every theory of The Python Final Bible (Ch 1 to 15) plus 5 Pro Engineering chapters (Ch 16 to 20), 5 AI-Era chapters (Ch 21 to 25), 44 Viva drills, 2 Mock Exams, and 10 Projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
