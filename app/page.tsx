
import css from "./page.module.css";
import Join from "@/components/Join/Join";



export default function Page() {
  return (

    <main>
      <>
        <section className={css.container}>
          <Join isAuthenticated={isAuthenticated} />
        </section>
      </>
    </main>

  );
}


