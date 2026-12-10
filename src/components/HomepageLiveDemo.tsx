import { useState } from 'react';
import { ArrowRight, Cpu, Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { InteractiveVisualizer } from './InteractiveVisualizers';
import type { VisualizerId } from '../data/types';

interface HomepageLiveDemoProps {
  onOpenChapter: (chapterId: number) => void;
}

const DEMO_TABS: { id: VisualizerId; label: string; chapterId: number; caption: string }[] = [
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
              Do not just read Python. Manipulate it live.
            </h2>
            <p className="text-base text-slate-600">
              Every hard concept becomes intuitive in seconds when you can drag sliders, step memory pointers, and run real code.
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
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Interactive Lab Directly on Landing Page */}
        <div className="space-y-3">
          <InteractiveVisualizer id={active.id} />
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

        {/* Clean 3-Column Architectural Feature Pillars (Zero nested cards) */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#1D5B8A] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B1220]">14 Bespoke Visual Labs</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Interactive trace tables, memory aliasing boxes, Venn sets, OOP blueprints, lazy generator pipelines, Big-O curves, and Git time machines.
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
              <div className="flex items-center">
                <Cpu className="w-5 h-5" />
              </div>
            </div>
            <h3 className="text-lg font-extrabold text-[#0B1220]">Zero to Pro + Exam Ready</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Spans every theory of The Python Final Bible (Ch 1 to 15) plus 5 Pro Engineering chapters (Ch 16 to 20), 44 Viva drills, 2 Mock Exams, and 10 Projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Keep unused imports clean
export { Layers, Zap };
