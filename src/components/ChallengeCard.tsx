"use client";
import { useState } from "react";
import ClassroomShare from "@/components/ClassroomShare";
import Mascot from "@/components/Mascot";
import { UnlockedPill } from "@/components/UnlockedStrip";
import { track } from "@/lib/progress";
import { challengeUrl, fmtTime, type Challenge } from "@/lib/challenge";

interface Props {
  mine: Challenge;
  /** The friend's result when this quiz was opened from a challenge link. */
  theirs: Challenge | null;
  quizPath: string;
  shareLabel: string;
  lens: string;
  playful: boolean;
}

const WA_ICON = (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.243-1.216l-.252-.149-3.054.801.801-3.054-.149-.252A8 8 0 1112 20z" />
  </svg>
);

export default function ChallengeCard({ mine, theirs, quizPath, shareLabel, lens, playful }: Props) {
  const [copied, setCopied] = useState(false);
  const rematch = !!theirs;

  let verdict: "win" | "lose" | "draw" | null = null;
  let headline = "Challenge a friend";
  let sub = `Send this quiz with your score. Your friend gets the same ${mine.total} questions, and you both see who won.`;
  if (theirs) {
    verdict = mine.score > theirs.score ? "win" : mine.score < theirs.score ? "lose" : "draw";
    headline = verdict === "win" ? "You won the challenge!" : verdict === "lose" ? "Your friend won this round" : "It's a draw!";
    const faster = mine.secs < theirs.secs ? "you were faster" : mine.secs > theirs.secs ? "they were faster" : "same time too";
    sub = verdict === "draw" ? `Same score, and ${faster}. Send a rematch to settle it.` : verdict === "win" ? "Send it back and let them try for a rematch." : "Read the explanations below, then challenge them back.";
  }

  const both = theirs ? mine.right.filter((r, i) => r && theirs.right[i]).length : 0;
  const onlyMe = theirs ? mine.right.filter((r, i) => r && !theirs.right[i]).length : 0;
  const onlyThem = theirs ? theirs.right.filter((r, i) => r && !mine.right[i]).length : 0;

  const text = theirs
    ? `Rematch! I scored ${mine.score}/${mine.total} on ${shareLabel} (you got ${theirs.score}). Your turn:`
    : `I challenge you! I scored ${mine.score}/${mine.total} on ${shareLabel}. Same questions, can you beat me?`;

  const sent = (channel: string) => track(rematch ? "challenge_rematch" : "challenge_create", { channel, score_pct: Math.round((mine.score / mine.total) * 100), lens });

  const shareWhatsApp = () => {
    sent("whatsapp");
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${challengeUrl(quizPath, mine, "whatsapp")}`)}`, "_blank");
  };
  const shareOther = async () => {
    const url = challengeUrl(quizPath, mine, "share");
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
    if (nav.share) {
      try { await nav.share({ text, url }); sent("native"); } catch { /* cancelled */ }
      return;
    }
    try { await navigator.clipboard.writeText(`${text}\n${url}`); setCopied(true); sent("copy"); setTimeout(() => setCopied(false), 2500); } catch { /* ignore */ }
  };

  return (
    <div id="tpg-challenge" className={`tpg-challenge ${theirs ? "bg-white" : "tpg-unlocked-card tpg-challenge-card"} rounded-2xl p-6 sm:p-8 mb-8 text-center ${verdict ? `is-${verdict}` : ""}`}>
      {!theirs && <UnlockedPill />}
      {playful && <div className="flex justify-center mb-2"><Mascot mood={verdict === "lose" ? "think" : "cheer"} size={64} /></div>}
      <p className="text-brand-navy font-bold text-xl sm:text-2xl mb-1">{headline}</p>
      <p className="text-gray-600 text-sm mb-5">{sub}</p>

      {theirs && (
        <>
          <div className="grid grid-cols-2 gap-3 mb-4 max-w-sm mx-auto">
            <div className={`rounded-xl border-2 p-3 ${verdict === "win" ? "border-green-500 bg-green-50" : "border-gray-200"}`}>
              <div className="text-xs uppercase tracking-wide text-gray-500">You</div>
              <div className="text-2xl font-bold text-brand-navy">{mine.score}/{mine.total}</div>
              <div className="text-xs text-gray-500">{fmtTime(mine.secs)}</div>
            </div>
            <div className={`rounded-xl border-2 p-3 ${verdict === "lose" ? "border-green-500 bg-green-50" : "border-gray-200"}`}>
              <div className="text-xs uppercase tracking-wide text-gray-500">Your friend</div>
              <div className="text-2xl font-bold text-brand-navy">{theirs.score}/{theirs.total}</div>
              <div className="text-xs text-gray-500">{fmtTime(theirs.secs)}</div>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-5">
            You both got <b>{both}</b> right · only you got <b>{onlyMe}</b> · only your friend got <b>{onlyThem}</b>
          </p>
        </>
      )}

      <div className="flex gap-3 justify-center flex-wrap">
        <button onClick={shareWhatsApp} className="tpg-wa-btn inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold">
          {WA_ICON}
          {rematch ? "Send a rematch on WhatsApp" : "Challenge on WhatsApp"}
        </button>
        <button onClick={shareOther} className="bg-white text-gray-700 border border-gray-300 px-5 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
          {copied ? "Link copied!" : "Share another way"}
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-4">The link only carries your score and time. No names, nothing saved on our server.</p>
      <div className="mt-4">
        <ClassroomShare
          url={`https://www.thepractiseground.in${quizPath}`}
          title={shareLabel}
          body={`Free quiz with ${mine.total} questions. Instant results, no sign-up.`}
          location="quiz_result"
          label="Teacher? Share to Google Classroom"
          className="!border-0 !bg-transparent underline !px-0 !py-0 font-medium"
        />
      </div>
    </div>
  );
}
