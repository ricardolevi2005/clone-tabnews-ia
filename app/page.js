import { Suspense } from "react";
import Confete from "./confete";

// Lido da API pública a cada acesso (sem cache).
export const dynamic = "force-dynamic";

const SITE_OFICIAL = "https://www.tabnews.com.br";

// Limite para a API externa não segurar a resposta indefinidamente.
const TIMEOUT_API_MS = 3000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(`${SITE_OFICIAL}/api/v1/contents?per_page=1`, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_API_MS),
    });
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null) return "Total de conteúdos indisponível no momento.";

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      Tabnews
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Página Quebrada</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o Tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        {/* O restante da página é enviado na hora; o total chega por streaming. */}
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a href={SITE_OFICIAL} target="_blank" rel="noopener noreferrer">
        Visitar o site oficial do TabNews
      </a>
    </main>
  );
}
