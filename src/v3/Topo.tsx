import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Hex } from "./Aparelhos";
import { fora, zap } from "./contato";
import "./v3.css";

const LINKS = [
  ["/#projetos", "Trabalhos"],
  ["/#processo", "Na prática"],
  ["/#servicos", "O que faço"],
  ["/#duvidas", "Dúvidas"],
];

const Topo = () => {
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      document.getElementById("abrir-menu")?.focus();
    };
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  return (
    <header className="v3 topo">
      <div className="topo-barra">
        <Link to="/" className="topo-marca" onClick={() => window.scrollTo({ top: 0 })}>
          <Hex /> Palomino Tech
        </Link>
        <nav id="menu" className={aberto ? "topo-links aberto" : "topo-links"} aria-label="Navegação">
          {LINKS.map(([href, nome]) => (
            <a key={href} href={href} onClick={() => setAberto(false)}>{nome}</a>
          ))}
          <Link to="/apps" aria-current={pathname === "/apps" ? "page" : undefined} onClick={() => setAberto(false)}>Apps</Link>
        </nav>
        <a className="btn btn-tinta topo-zap" href={zap("Olá, Rodrigo! Vi o site da Palomino Tech e quero conversar sobre um projeto.")} {...fora}>WhatsApp</a>
        <button id="abrir-menu" type="button" className="topo-menu" aria-controls="menu" aria-expanded={aberto} aria-label="Menu" onClick={() => setAberto(!aberto)}>
          {aberto ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
};

export default Topo;
