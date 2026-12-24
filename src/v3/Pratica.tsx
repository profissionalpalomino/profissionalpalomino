import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Celular } from "./Aparelhos";

const Conversa = () => (
  <div className="zap" role="img" aria-label="Exemplo de lembrete no WhatsApp: a barbearia pergunta se o cliente confirma e ele responde que sim">
    <div className="zap-topo"><i>BM</i><span><b>Barbearia Modelo</b>conta comercial</span></div>
    <div className="zap-corpo">
      <p>Oi, Lucas! Passando para lembrar do seu corte com o Rafael amanhã, às 15h.<small>18:00</small></p>
      <p>Posso confirmar?<small>18:00</small></p>
      <p className="meu">Pode sim, até amanhã!<small>18:04</small></p>
      <p>Confirmado. Até amanhã!<small>18:04</small></p>
    </div>
  </div>
);

const Fechamento = () => (
  <div className="caixa" role="img" aria-label="Exemplo de fechamento: 8 cortes de 45 reais somam 360, comissão de 50 por cento é 180, ficam 180 na casa">
    <span>Hoje, com o Rafael</span>
    <b className="caixa-total">R$ 360</b>
    <dl>
      <div><dt>8 cortes de R$ 45</dt><dd>R$ 360</dd></div>
      <div><dt>Comissão de 50%</dt><dd>R$ 180</dd></div>
      <div><dt>Fica na casa</dt><dd>R$ 180</dd></div>
    </dl>
    <p className="caixa-sub">Como pagaram</p>
    <div className="caixa-barra"><i /><i /></div>
    <p className="caixa-pag"><span>Pix R$ 225</span><span>Cartão R$ 135</span></p>
    <span className="caixa-ok"><Check size={18} aria-hidden="true" /> Caixa fechado</span>
  </div>
);

const MOMENTOS = [
  { hora: "22h40", titulo: "O cliente marca sozinho", texto: "A porta já fechou, mas o link continua aberto. Ele escolhe o serviço, o barbeiro e um horário livre, sem ninguém responder mensagem.", tela: <img src="/trabalhos/barb-cliente-cel.webp" loading="lazy" alt="Página em que o cliente escolhe o serviço e vê o preço" /> },
  { hora: "18h", titulo: "O lembrete sai na véspera", texto: "A mensagem vai pelo WhatsApp e o cliente confirma respondendo. Quem não vem avisa antes, e o horário volta para a agenda.", tela: <Conversa /> },
  { hora: "19h30", titulo: "O caixa já está fechado", texto: "O que cada um atendeu, quanto é de comissão e quanto fica na casa. Sem caderno e sem calculadora no fim do dia.", tela: <Fechamento /> },
];

const Pratica = () => {
  const [ativo, setAtivo] = useState(0);
  const lista = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const itens = Array.from(lista.current?.children ?? []);
    const io = new IntersectionObserver(
      (v) => v.forEach((e) => { if (e.isIntersecting) setAtivo(itens.indexOf(e.target)); }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    itens.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section id="processo" className="secao pratica">
      <div className="miolo">
        <h2 className="entra">Um dia de barbearia, sem caderno</h2>
        <div className="pratica-grade">
          <div className="pratica-lista" ref={lista}>
            {MOMENTOS.map((m, i) => (
              <div key={m.hora} className={i === ativo ? "momento ativo" : "momento"}>
                <time>{m.hora}</time>
                <h3>{m.titulo}</h3>
                <p>{m.texto}</p>
                <Celular className="momento-tela">{m.tela}</Celular>
              </div>
            ))}
            </div>
          <div className="pratica-palco" aria-hidden="true">
            <Celular>
              {MOMENTOS.map((m, i) => <div key={m.hora} className={i === ativo ? "tela ativa" : "tela"}>{m.tela}</div>)}
            </Celular>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pratica;
