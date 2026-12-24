import { ArrowUpRight, Plus, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Hex } from "./Aparelhos";
import { AGENDA_URL, EMAIL, fora, zap } from "./contato";
import "./v3.css";

const SERVICOS = [
  ["Sistema sob medida", "Agenda, clientes, caixa e comissão do jeito que a sua equipe já trabalha. Abre no celular, sem instalar nada.", "um sistema sob medida"],
  ["Site que leva ao WhatsApp", "Página rápida no celular, preparada para o Google, com seus preços e um botão que já abre a conversa escrita.", "um site para o meu negócio"],
  ["Automação de tarefa repetida", "Lembrete de horário, aviso das contas do dia e formulário que alimenta seus sistemas sem copiar e colar.", "uma automação para a minha empresa"],
];

export const Servicos = () => (
  <section id="servicos" className="secao">
    <div className="miolo">
      <h2 className="entra">O que dá para resolver</h2>
      <div className="servicos">
        {SERVICOS.map(([nome, texto, assunto]) => (
          <a key={nome} className="servico entra" href={zap(`Olá, Rodrigo! Quero saber mais sobre ${assunto}.`)} {...fora}>
            <h3>{nome}</h3>
            <p>{texto}</p>
            <span className="servico-seta"><ArrowUpRight size={22} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export const Quem = () => (
  <section className="secao quem">
    <div className="miolo quem-grade">
      <img className="entra" src="/trabalhos/rodrigo.webp" width={1000} height={1250} loading="lazy" alt="Rodrigo Palomino sorrindo, de braços cruzados" />
      <div>
        <h2 className="entra">Quem atende é quem programa</h2>
        <p className="quem-frase entra">Sou o Rodrigo Palomino, de Lagoa Santa. Trabalho há 8 anos com clientes e dados em banco e empresa de tecnologia, e levo isso para o pequeno negócio.</p>
        <ol className="passos">
          <li className="entra"><strong>15 minutos de conversa</strong>Você conta a rotina e o que mais atrasa o seu dia.</li>
          <li className="entra"><strong>Uma demonstração funcionando</strong>Você mexe nela antes de fechar qualquer coisa.</li>
          <li className="entra"><strong>No ar</strong>Site e agenda costumam sair em poucos dias. Sistema com regra própria leva de 1 a 3 semanas.</li>
        </ol>
        <a className="link entra" href="https://rodrigo.palominotech.com.br" {...fora}>Conhecer minha trajetória <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
);

// Textos literais das avaliações públicas no Google (consulta de 27/10/2026).
const AVALIACOES = [
  ["Excelente! Me trouxe soluções inovadoras para minha empresa. Agora a operação funciona de forma muito mais fluida graças ao serviços da Palomino. Indico pra todos", "Daniele Lages"],
  ["Suas soluções em IA me economizou muito tempo e dinheiro! Indico para qualquer tipo de negócio", "Pedro Campos"],
  ["Empresa confiável, com profissionais competentes e comprometidos com a qualidade do serviço prestado. Recomendo pela seriedade e profissionalismo!", "Grazielle Ávila"],
];

export const Avaliacoes = () => (
  <section id="depoimentos" className="secao">
    <div className="miolo notas">
      <div className="notas-lado entra">
        <h2>5,0 no Google</h2>
        <span className="estrelas" aria-hidden="true">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={22} fill="currentColor" strokeWidth={0} />)}</span>
        <p>São 13 avaliações públicas.</p>
        <a className="link" href="https://search.google.com/local/reviews?placeid=ChIJ4WffRI6_pgARx2M4Tad4mqo" {...fora}>Ler no Google <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
      <div className="notas-lista">
        {AVALIACOES.map(([texto, nome]) => (
          <figure key={nome} className="entra"><blockquote>{texto}</blockquote><figcaption>{nome}</figcaption></figure>
        ))}
      </div>
    </div>
  </section>
);

const DUVIDAS = [
  ["Pago a mais por funcionário?", "Não. O sistema é feito para a sua operação, sem taxa por cadeira ou por profissional cadastrado."],
  ["Minha equipe não entende de tecnologia. Vai conseguir usar?", "Vai. A tela é pensada para quem usa o celular na correria do dia, e abre no navegador, sem baixar aplicativo."],
  ["Quanto tempo leva para ficar pronto?", "Agenda e site costumam sair em poucos dias, muitas vezes em menos de uma semana. Sistema com regras próprias leva de 1 a 3 semanas, com cronograma combinado."],
  ["E se eu mudar preço, serviço ou equipe?", "Você mesmo muda, pelo painel, quando quiser."],
  ["Se der problema, com quem eu falo?", "Com quem programou, pelo WhatsApp. Sem fila, sem abrir chamado e sem robô."],
];

export const Duvidas = () => (
  <section id="duvidas" className="secao duvidas">
    <div className="miolo duvidas-grade">
      <h2 className="entra">Antes de você perguntar</h2>
      <div className="entra">
        {DUVIDAS.map(([p, r], i) => (
          <details key={p} open={i === 0}>
            <summary>{p}<Plus size={22} aria-hidden="true" /></summary>
            <p>{r}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const Rodape = () => (
  <footer className="v3 rodape" id="contato">
    <div className="rodape-cartao">
      <div className="rodape-hex"><Hex traco={1.6} /></div>
      <h2>Conta o que trava o seu dia</h2>
      <p>Você recebe uma ideia de prazo e de investimento, sem compromisso.</p>
      <div className="acoes">
        <a className="btn btn-marca" href={zap("Olá, Rodrigo! Quero contar o que trava o dia na minha empresa.")} {...fora}>Conversar no WhatsApp</a>
        <a className="btn btn-escuro" href={AGENDA_URL} {...fora}>Agendar 15 minutos</a>
      </div>
      <div className="rodape-base">
        <span>Palomino Tech, Lagoa Santa, MG</span>
        <nav aria-label="Contatos">
          <a href={`mailto:${EMAIL}`}>E-mail</a>
          <a href="https://instagram.com/palominotech" {...fora}>Instagram</a>
          <a href="https://www.linkedin.com/company/palominotech" {...fora}>LinkedIn</a>
          <Link to="/apps">Apps</Link>
        </nav>
      </div>
    </div>
  </footer>
);
