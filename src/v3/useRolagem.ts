import { useEffect, type RefObject } from "react";

// Entrega a posição do elemento na tela a cada quadro de rolagem. Parado para quem pede menos movimento.
export function useRolagem(ref: RefObject<HTMLElement>, aoRolar: (el: HTMLElement, caixa: DOMRect, altura: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const caixa = el.getBoundingClientRect();
      if (caixa.bottom > -200 && caixa.top < window.innerHeight + 200) aoRolar(el, caixa, window.innerHeight);
    };
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(medir); };
    medir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(pedido);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
