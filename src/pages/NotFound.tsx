const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF9F7] px-6 text-[#1A1714]">
      <div className="max-w-md text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#D2513F]">Erro 404</p>
        <h1 className="mb-3 text-4xl font-bold">Página não encontrada</h1>
        <p className="mb-6 text-base text-[#5C5852]">
          O endereço acessado não existe ou foi movido.
        </p>
        <a
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D2513F] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Voltar para o início
        </a>
      </div>
    </main>
  );
};

export default NotFound;
