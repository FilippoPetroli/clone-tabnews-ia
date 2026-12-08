import Confete from "./confete";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) },
    );
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return resposta.ok && total ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "2rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confete />
      <h1>🚧 Página quebrada</h1>
      <p style={{ maxWidth: "40rem", fontSize: "1.25rem", lineHeight: 1.5 }}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      {total !== null && (
        <p style={{ fontSize: "1.1rem" }}>
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </p>
      )}
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
