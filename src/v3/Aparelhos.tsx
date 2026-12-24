import type { CSSProperties, ReactNode } from "react";

export const Hex = ({ traco = 6 }: { traco?: number }) => (
  <svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 9.5 51.5 20.75v22.5L32 54.5 12.5 43.25v-22.5Z" fill="none" stroke="currentColor" strokeWidth={traco} strokeLinejoin="round" />
  </svg>
);

export const Janela = ({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <div className={`janela ${className}`} style={style}>
    <div className="janela-vidro">{children}</div>
  </div>
);

export const Celular = ({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) => (
  <div className={`celular ${className}`} style={style}>
    <div className="celular-vidro">{children}</div>
  </div>
);
