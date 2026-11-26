import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6 py-28">
      <div className="max-w-xl text-center">
        <p className="display text-6xl text-cyan">404</p>
        <h1 className="display mt-4 text-4xl text-ink">Página não encontrada</h1>
        <p className="mt-4 text-muted">
          Esse recorte não existe. Volte para a página inicial e continue explorando os projetos.
        </p>
        <Link href="/" className="btn btn-vinyl mt-8">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
