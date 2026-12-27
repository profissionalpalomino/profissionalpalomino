import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import React from "react";
import App from "../App";

describe("Rotas principais da Palomino Tech", () => {
  it("renderiza a página inicial com título principal", () => {
    const html = renderToString(
      React.createElement(StaticRouter, { location: "/" }, React.createElement(App))
    );
    expect(html).toContain("<h1");
    expect(html).toContain("Palomino Tech");
  });

  it("renderiza a página /apps com título principal", () => {
    const html = renderToString(
      React.createElement(StaticRouter, { location: "/apps" }, React.createElement(App))
    );
    expect(html).toContain("<h1");
    expect(html).toContain("Site Finder");
  });

  it("renderiza 404 em português para rota inexistente", () => {
    const html = renderToString(
      React.createElement(StaticRouter, { location: "/rota-que-nao-existe" }, React.createElement(App))
    );
    expect(html).toContain("Página não encontrada");
    expect(html).toContain("Voltar para o início");
  });
});
