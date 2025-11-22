import styles from "./page.module.css";
import ClickerWithAchievements from "@/components/ClickerWithAchievements";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Clicker</h1>
          <p>A tiny Next.js app to count your clicks with local persistence and achievements.</p>
        </div>
        <ClickerWithAchievements />
      </main>
    </div>
  );
}
