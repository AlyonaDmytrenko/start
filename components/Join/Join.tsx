
import Link from "next/link";
import styles from "./Join.module.css";

type JoinProps = {
  isAuthenticated: boolean;
};

export default function Join({ isAuthenticated }: JoinProps) {
  return (
    <section className={styles.container} id="join">
      <h2 className={styles.title}>Приєднуйтесь до нашої спільноти</h2>

      <p className={styles.text}>
        Долучайтеся до мандрівників, які діляться своїми історіями та надихають на нові пригоди.
      </p>

      <Link
        href={isAuthenticated ? "/auth/profile" : "/auth/register"}
        className={styles.button}
      >
        {isAuthenticated ? "Збережені" : "Зареєструватися"}
      </Link>
    </section>
  );
}


