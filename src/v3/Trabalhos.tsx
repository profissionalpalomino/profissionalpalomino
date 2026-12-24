import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Celular, Janela } from "./Aparelhos";
import { fora } from "./contato";
import { useRolagem } from "./useRolagem";

const MODELOS = [
  { img: "serena", nome: "Serena", texto: "Clínica de dermatologia", url: "/demos/serena/index.html" },
  { img: "deco", nome: "Venda do Deco", texto: "Bar com cardápio e história", url: "/demos/venda-do-deco/index.html" },
  { img: "vanguard", nome: "Vanguard", texto: "Barbearia com preços e horários", url: "/demos/barbearia/index.html" },
];

const Trabalhos = () => {
  const paulin = useRef<HTMLElement>(null);

  // O site do cliente rola dentro da moldura enquanto a página rola.
  useRolagem(paulin, (el, caixa, altura) => {
    const p = Math.min(1, Math.max(0, (altura * 0.38 - caixa.top) / (altura * 0.38 + caixa.height * 0.8)));
    el.style.setProperty("--p", p.toFixed(4));
  });

  return (
    <section id="projetos" className="secao">
      <div className="miolo">
        <div className="secao-topo">
          <h2 className="entra">Abra e mexa à vontade</h2>
          <p className="entra">Tudo aqui está no ar. Os sistemas usam dados de exemplo, então pode clicar em qualquer botão.</p>
        </div>

        <article className="obra obra-paulin entra" ref={paulin}>
          <div className="obra-texto">
            <h3>Paulín Baterias</h3>
            <p>Quem está com o carro parado não quer ler. O site pergunta “Ficou na mão?” e resolve em um toque, por WhatsApp ou ligação, 24 horas.</p>
            <a className="btn btn-claro" href="https://paulinbaterias.com.br" {...fora}>Abrir o site <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <div className="obra-tela">
            <Janela><img className="corre" src="/trabalhos/paulin-inteiro.webp" loading="lazy" alt="Site da Paulín Baterias no computador" /></Janela>
            <Celular><img className="corre" src="/trabalhos/paulin-inteiro-cel.webp" loading="lazy" alt="Site da Paulín Baterias no celular" /></Celular>
          </div>
        </article>

        <div className="dupla">
          <a className="obra obra-barb entra" href="/demos/gestao-barbearia/index.html" {...fora}>
            <div className="obra-texto">
              <h3>Gestão Barbearia <ArrowUpRight size={22} aria-hidden="true" /></h3>
              <p>Agenda por barbeiro, comissão calculada e o resultado do mês em uma tela.</p>
            </div>
            <Janela><img src="/trabalhos/barb-resultados.webp" loading="lazy" alt="Resultados do mês: faturamento, comissão por barbeiro e formas de pagamento" /></Janela>
          </a>
          <a className="obra obra-psi entra" href="https://gestaopsicologo.palominotech.com.br" {...fora}>
            <div className="obra-texto">
              <h3>Gestão Psicólogos <ArrowUpRight size={22} aria-hidden="true" /></h3>
              <p>Quem veio, quem pagou e quanto falta receber. Um toque em “Recebi” e pronto.</p>
            </div>
            <Celular><img src="/trabalhos/psi-agenda.webp" loading="lazy" alt="Agenda do dia com sessões pagas e a receber" /></Celular>
          </a>
        </div>

        <h3 className="modelos-titulo entra">Modelos de site para partir de algum lugar</h3>
        <div className="modelos">
          {MODELOS.map((m) => (
            <a key={m.img} className="modelo entra" href={m.url} {...fora}>
              <span className="modelo-tela"><img src={`/trabalhos/${m.img}.webp`} loading="lazy" alt={`Página inicial do modelo ${m.nome}`} /></span>
              <span className="modelo-nome"><strong>{m.nome}</strong>{m.texto}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trabalhos;
