
// import Link from "next/link";
// import styles from "./Join.module.css";

// type JoinProps = {
//   isAuthenticated: boolean;
// };

// export default function Join({ isAuthenticated }: JoinProps) {
//   return (
//     <section className={styles.container} id="join">
//       <h2 className={styles.title}>Приєднуйтесь до нашої спільноти</h2>

//       <p className={styles.text}>
//         Долучайтеся до мандрівників, які діляться своїми історіями та надихають на нові пригоди.
//       </p>

//       <Link
//         href={isAuthenticated ? "/auth/profile" : "/auth/register"}
//         className={styles.button}
//       >
//         {isAuthenticated ? "Збережені" : "Зареєструватися"}
//       </Link>
//     </section>
//   );
// }


"use client";

import { useRouter } from "next/navigation";
import styles from "./Join.module.css";

export default function Join({ isAuthenticated }: { isAuthenticated: boolean }) {
  const router = useRouter();

  const handleClick = () => {
    if (isAuthenticated) {
      router.push("/auth/profile");
    } else {
      router.push("/auth/register");
    }
  };

  return (
    <section className={styles.container} id="join">
      <h2 className={styles.title}>Приєднуйтесь до нашої спільноти</h2>

      <p className={styles.text}>
        Долучайтеся до мандрівників, які діляться своїми історіями та надихають на нові пригоди.
      </p>
      </p>

      <button onClick={handleClick} className={styles.button}>
        {isAuthenticated ? "Збережені" : "Зареєструватися"}
      </button>
    </section>
  );
}


