import { useEffect } from "react";

// Cada bloco entra uma vez quando chega à tela. O HTML pronto já vem visível: o que está na
// primeira tela é marcado como visto antes de ligar a animação, para não piscar.
export function useEntrada() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const blocos = Array.from(document.querySelectorAll<HTMLElement>(".entra"));
    blocos.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("visto");
    });
    document.documentElement.classList.add("anima");
    const io = new IntersectionObserver(
      (itens) =>
        itens.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("visto");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    blocos.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      document.documentElement.classList.remove("anima");
    };
  }, []);
}
