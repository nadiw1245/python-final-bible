import { useMemo, useState } from 'react';
import { Award, X } from 'lucide-react';
import { ALL_CHAPTERS, CHAPTER_BY_ID } from './data';
import { useProgress } from './store/useProgress';
import { Navbar, type ActiveTab } from './components/Navbar';
import { HeroLanding } from './components/HeroLanding';
import { QuestPath } from './components/QuestPath';
import { ChapterLesson } from './components/ChapterLesson';
import { VivaDojo } from './components/VivaDojo';
import { MockExamArena } from './components/MockExamArena';
import { ChallengesHub } from './components/ChallengesHub';
import { SandboxPlayground } from './components/SandboxPlayground';
import { ScoreboardModal } from './components/ScoreboardModal';

export default function App() {
  const {
    progress,
    newBadgeToast,
    dismissBadgeToast,
    awardXp,
    loseHeart,
    refillHearts,
    recordChapterQuest,
    toggleVivaMastered,
    toggleChallengeComplete,
    recordMockExamScore,
    resetAllProgress,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<ActiveTab>('quest');
  const [activeChapterId, setActiveChapterId] = useState<number | null>(null);
  const [scoreboardOpen, setScoreboardOpen] = useState(false);

  const nextChapterId = useMemo(() => {
    const firstIncomplete = ALL_CHAPTERS.find(
      (c) => !progress.completedChapters.includes(c.id)
    );
    return firstIncomplete ? firstIncomplete.id : 15;
  }, [progress.completedChapters]);

  function handleSelectTab(tab: ActiveTab) {
    setActiveTab(tab);
    setActiveChapterId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenChapter(chapterId: number) {
    setActiveTab('quest');
    setActiveChapterId(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleGoHome() {
    setActiveTab('quest');
    setActiveChapterId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleJumpToMap() {
    const el = document.getElementById('quest-worlds');
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  const activeChapter = activeChapterId !== null ? CHAPTER_BY_ID[activeChapterId] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFC] text-[#0F172A]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenScoreboard={() => setScoreboardOpen(true)}
        onGoHome={handleGoHome}
        progress={progress}
      />

      {/* Celebratory Badge Toast */}
      {newBadgeToast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl bg-[#0F172A] text-white border-2 border-[#F5C518] p-4 shadow-2xl flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F5C518] text-[#0F172A] flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#F5C518]">
              Badge Unlocked!
            </div>
            <div className="text-sm font-extrabold">{newBadgeToast.title}</div>
            <p className="text-xs text-slate-300 mt-0.5">{newBadgeToast.description}</p>
          </div>
          <button
            type="button"
            onClick={dismissBadgeToast}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <main className="flex-1">
        {activeTab === 'quest' && activeChapter ? (
          <ChapterLesson
            key={activeChapter.id}
            chapter={activeChapter}
            progress={progress}
            onBack={() => setActiveChapterId(null)}
            onSelectChapter={handleOpenChapter}
            onLoseHeart={loseHeart}
            onRefillHearts={refillHearts}
            onCompleteQuest={recordChapterQuest}
            onAwardXp={awardXp}
          />
        ) : activeTab === 'quest' ? (
          <>
            <HeroLanding
              progress={progress}
              nextChapterId={nextChapterId}
              onStartQuest={handleOpenChapter}
              onJumpToMap={handleJumpToMap}
            />
            <QuestPath
              progress={progress}
              nextChapterId={nextChapterId}
              onOpenChapter={handleOpenChapter}
              onSelectTab={handleSelectTab}
            />
          </>
        ) : activeTab === 'viva' ? (
          <VivaDojo progress={progress} onToggleMastered={toggleVivaMastered} />
        ) : activeTab === 'exams' ? (
          <MockExamArena progress={progress} onSaveScore={recordMockExamScore} />
        ) : activeTab === 'challenges' ? (
          <ChallengesHub
            progress={progress}
            onToggleComplete={toggleChallengeComplete}
          />
        ) : (
          <SandboxPlayground onRunXp={() => awardXp(5)} />
        )}
      </main>

      {/* Clean Sunlit Footer */}
      <footer className="border-t-2 border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <div>
            <span className="font-extrabold text-[#0F172A]">PyBible</span>{' '}
            <span>
              Interactive companion to The Python Final Bible (CM1601 Programming Fundamentals, Nadiw).
            </span>
          </div>
          <div className="flex items-center gap-4 font-bold text-[#1D5B8A]">
            <button type="button" onClick={handleGoHome} className="hover:underline cursor-pointer">
              Quest Map
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('viva')}
              className="hover:underline cursor-pointer"
            >
              Viva Dojo
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('exams')}
              className="hover:underline cursor-pointer"
            >
              Mock Exams
            </button>
            <button
              type="button"
              onClick={() => setScoreboardOpen(true)}
              className="hover:underline cursor-pointer"
            >
              Scoreboard
            </button>
          </div>
        </div>
      </footer>

      <ScoreboardModal
        open={scoreboardOpen}
        onClose={() => setScoreboardOpen(false)}
        progress={progress}
        onReset={resetAllProgress}
        onRefillHearts={refillHearts}
      />
    </div>
  );
}
