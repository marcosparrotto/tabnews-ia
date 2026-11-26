import { Suspense } from "react";
import ConfettiCelebration from "./confetti-celebration";
import styles from "./page.module.css";

const contentsUrl =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";
const numberFormat = new Intl.NumberFormat("pt-BR");

async function getPublishedContentTotal() {
  try {
    const response = await fetch(contentsUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    const total = response.headers.get("x-pagination-total-rows");
    if (response.ok && total && /^\d+$/.test(total)) {
      return numberFormat.format(BigInt(total));
    }
  } catch {
    return null;
  }

  return null;
}

export const metadata = {
  title: "Em construção | TabNews",
};

async function PublishedContentTotal() {
  const total = await getPublishedContentTotal();

  return total !== null ? (
    <p>
      <strong>{total}</strong> conteúdos publicados no TabNews
    </p>
  ) : (
    <p>Total de conteúdos publicados temporariamente indisponível.</p>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <ConfettiCelebration />
      <section className={styles.panel} aria-labelledby="page-title">
        <h1 id="page-title">Em construção</h1>
        <p className={styles.description}>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <div className={styles.total}>
          <Suspense
            fallback={<p>Consultando o total de conteúdos publicados…</p>}
          >
            <PublishedContentTotal />
          </Suspense>
        </div>
        <a href="https://www.tabnews.com.br/">
          Visitar o site oficial do TabNews
        </a>
      </section>
    </main>
  );
}
