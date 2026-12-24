import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Celular, Janela } from "./Aparelhos";
import { AGENDA_URL, fora, zap } from "./contato";
import { useRolagem } from "./useRolagem";

type Palco = { id: string; aba: string; pc?: string; cel: string[]; nome: string; tipo: string; link: string };

const PALCOS: Palco[] = [
  { id: "barbearia", aba: "Barbearia", pc: "barb-hoje", cel: ["barb-cliente-cel"], nome: "Gestão Barbearia", tipo: "Sistema meu, com dados de exemplo", link: "/demos/gestao-barbearia/index.html" },
  { id: "consultorio", aba: "Consultório", cel: ["psi-pacientes", "psi-agenda", "psi-financeiro"], nome: "Gestão Psicólogos", tipo: "Sistema meu, com dados de exemplo", link: "https://gestaopsicologo.palominotech.com.br" },
  { id: "comercio", aba: "Comércio", pc: "paulin-inteiro", cel: ["paulin-cel"], nome: "Paulín Baterias", tipo: "Site de cliente, em Santa Luzia", link: "https://paulinbaterias.com.br" },
  { id: "clinica", aba: "Clínica", pc: "serena", cel: ["serena-cel"], nome: "Serena", tipo: "Modelo de site para clínica", link: "/demos/serena/index.html" },
  { id: "restaurante", aba: "Restaurante", pc: "deco", cel: ["deco-cel"], nome: "Venda do Deco", tipo: "Modelo de site para bar", link: "/demos/venda-do-deco/index.html" },
];

const Abertura = () => {
  const [n, setN] = useState(0);
  const palco = useRef<HTMLDivElement>(null);
  const atual = PALCOS[n];

  // As telas chegam inclinadas e assentam conforme a página sobe.
  useRolagem(palco, (el, caixa, altura) => {
    const p = Math.min(1, Math.max(0, (altura * 0.62 - caixa.top) / (altura * 0.5)));
    el.style.setProperty("--p", p.toFixed(3));
  });

  const teclas = (e: KeyboardEvent) => {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const novo = (n + passo + PALCOS.length) % PALCOS.length;
    setN(novo);
    document.getElementById(`aba-${PALCOS[novo].id}`)?.focus();
  };

  return (
    <section className="abertura" id="inicio">
      <div className="miolo abertura-topo">
        <h1>Feito para o jeito que você trabalha</h1>
        <div className="abertura-lado">
          <p>Sistemas, sites e automações de WhatsApp para pequenos negócios. Você conversa direto com quem programa.</p>
          <div className="acoes">
            <a className="btn btn-marca" href={zap("Olá, Rodrigo! Vi o site da Palomino Tech e quero conversar sobre um projeto.")} {...fora}>Conversar no WhatsApp</a>
            <a className="btn btn-claro" href={AGENDA_URL} {...fora}>Agendar 15 minutos</a>
          </div>
        </div>
      </div>

      <div className="palco" ref={palco} data-negocio={atual.id}>
        <div className="palco-abas" role="tablist" aria-label="Escolha um tipo de negócio" onKeyDown={teclas}>
          {PALCOS.map((p, i) => (
            <button key={p.id} id={`aba-${p.id}`} type="button" role="tab" aria-selected={i === n} aria-controls="palco-cena" tabIndex={i === n ? 0 : -1} data-track={`palco_${p.id}`} onClick={() => setN(i)}>{p.aba}</button>
          ))}
        </div>
        <div id="palco-cena" className={atual.pc ? "cena" : "cena cena-tres"} role="tabpanel" aria-labelledby={`aba-${atual.id}`} key={atual.id}>
          {atual.pc && (
            <Janela>
              <img src={`/trabalhos/${atual.pc}.webp`} alt={`Tela do ${atual.nome} no computador`} />
            </Janela>
          )}
          {atual.cel.map((c) => (
            <Celular key={c}><img src={`/trabalhos/${c}.webp`} alt={`Tela do ${atual.nome} no celular`} /></Celular>
          ))}
        </div>
        <a className="palco-legenda" href={atual.link} {...fora}>
          <span><strong>{atual.nome}</strong>{atual.tipo}</span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Abertura;
