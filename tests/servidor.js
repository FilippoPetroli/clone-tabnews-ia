import { spawn } from "node:child_process";
import { createServer } from "node:net";

function obterPortaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.on("error", reject);
    servidor.listen(0, () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function aguardarServidor(url, processo) {
  for (let tentativa = 0; tentativa < 100; tentativa++) {
    if (processo.exitCode !== null) {
      throw new Error("O servidor do Next.js encerrou antes de ficar pronto.");
    }

    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  throw new Error(`O servidor não respondeu em ${url}.`);
}

export default async function setup(projeto) {
  process.loadEnvFile(".env.development");

  const porta = await obterPortaLivre();
  const urlBase = `http://localhost:${porta}`;

  const servidor = spawn("npx", ["next", "start", "--port", String(porta)], {
    stdio: "ignore",
    detached: true,
  });

  try {
    await aguardarServidor(urlBase, servidor);
  } catch (erro) {
    process.kill(-servidor.pid);
    throw erro;
  }

  projeto.provide("urlBase", urlBase);

  return () => process.kill(-servidor.pid);
}
