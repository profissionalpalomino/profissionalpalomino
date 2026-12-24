import { useEffect } from "react";
import { initTracker } from "@/lib/tracker";
import Abertura from "@/v3/Abertura";
import Pratica from "@/v3/Pratica";
import Topo from "@/v3/Topo";
import Trabalhos from "@/v3/Trabalhos";
import { Avaliacoes, Duvidas, Quem, Rodape, Servicos } from "@/v3/Resto";
import { useEntrada } from "@/v3/useEntrada";

const Index = () => {
  useEntrada();
  useEffect(() => {
    initTracker();
    const id = window.location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 150);
  }, []);

  return (
    <>
      <Topo />
      <main className="v3">
        <Abertura />
        <Trabalhos />
        <Pratica />
        <Servicos />
        <Quem />
        <Avaliacoes />
        <Duvidas />
      </main>
      <Rodape />
    </>
  );
};

export default Index;
