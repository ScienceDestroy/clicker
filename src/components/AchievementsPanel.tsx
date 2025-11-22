"use client";

import styles from "./AchievementsPanel.module.css";
import { ACHIEVEMENTS, getAchievementStatus, getLevel } from "@/lib/achievements";

export default function AchievementsPanel({ count }: { count: number }) {
  const status = getAchievementStatus(count);
  const { level, nextThreshold } = getLevel(count);

  const nextText =
    nextThreshold != null
      ? `${Math.max(0, nextThreshold - count)} to next level`
      : "Max level reached";

  return (
    <section className={styles.panel} aria-label="Achievements">
      <div className={styles.header}>
        <h2 style={{ margin: 0 }}>Achievements</h2>
        <span className={styles.levelBadge} aria-label={`Level ${level}`}>
          ⭐ Level {level}
          <span style={{ color: "var(--text-secondary)" }}>· {nextText}</span>
        </span>
      </div>
      <div className={styles.grid}>
        {ACHIEVEMENTS.map((a) => {
          const s = status[a.id];
          return (
            <article
              key={a.id}
              className={`${styles.card} ${s.unlocked ? "" : styles.locked}`}
              aria-label={`${a.name} achievement ${s.unlocked ? "unlocked" : "locked"}`}
            >
              <div className={styles.titleRow}>
                <span className={styles.emoji}>{a.icon ?? "🎯"}</span>
                <span className={styles.name}>{a.name}</span>
              </div>
              <div className={styles.desc}>{a.description}</div>
              <div className={styles.progress} aria-hidden>
                <div
                  className={styles.bar}
                  style={{ width: `${Math.round(s.progress * 100)}%` }}
                />
              </div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 6 }}>
                {s.unlocked ? "Unlocked" : `Needs ${a.threshold} clicks`}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
