"use client";

type ScoreMeterProps = {
  score: number;
};

export function ScoreMeter({ score }: ScoreMeterProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const degrees = Math.round((clamped / 100) * 360);

  return (
    <div className="score-meter">
      <div
        className="score-meter__ring"
        style={{
          background: `conic-gradient(var(--accent) ${degrees}deg, rgba(255,255,255,0.12) ${degrees}deg)`
        }}
      >
        <div className="score-meter__inner">
          <strong>{clamped}%</strong>
          <span>Match Score</span>
        </div>
      </div>
    </div>
  );
}
