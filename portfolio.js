// Portfólio completo: busca, categorias, páginas. O estado fica na URL.
const POR_PAGINA = 12;
let estado = lerEstado(location.search, SITE.categorias);

function guardar(chave, valor) {
  try { sessionStorage.setItem(chave, valor); } catch { /* sem armazenamento: só não restaura */ }
}
function lerGuardado(chave) {
  try { return sessionStorage.getItem(chave); } catch { return null; }
}

function botaoPagina(rotulo, pagina, { atual = false, desligado = false, nome } = {}) {
  const b = criar("button", "", rotulo);
  b.type = "button";
  if (atual) b.setAttribute("aria-current", "page");
  if (nome) b.setAttribute("aria-label", nome);
  b.disabled = desligado;
  b.addEventListener("click", () => {
    estado.p = pagina;
    desenhar();
    el("resultados").scrollIntoView();
    el("grade").querySelector("a")?.focus({ preventScroll: true });
  });
  const li = criar("li");
  li.append(b);
  return li;
}

function desenhar() {
  const daCategoria = filtrarFotos(SITE.fotos, estado.cat);
  const achadas = buscarFotos(daCategoria, estado.q, SITE.marcas);
  const { itens, atual, total } = paginar(achadas, estado.p, POR_PAGINA);
  estado.p = atual;

  el("grade").replaceChildren(...itens.map((f, i) => cartaoPeca(f, { adiar: i >= 4 })));
  el("vazio").hidden = achadas.length > 0;
  const n = achadas.length;
  el("contagem").textContent = !n ? "Nenhum trabalho encontrado"
    : total > 1 ? `${n} trabalhos, página ${atual} de ${total}`
    : n === 1 ? "1 trabalho" : `${n} trabalhos`;

  el("paginas").hidden = total < 2;
  el("paginas-lista").replaceChildren(
    botaoPagina("Anterior", atual - 1, { desligado: atual === 1 }),
    ...Array.from({ length: total }, (_, i) => botaoPagina(String(i + 1), i + 1, { atual: i + 1 === atual, nome: `Página ${i + 1}` })),
    botaoPagina("Próxima", atual + 1, { desligado: atual === total }),
  );

  for (const b of el("filtros").children) b.setAttribute("aria-pressed", String(b.dataset.cat === estado.cat));
  history.replaceState(null, "", location.pathname + escreverEstado(estado));
}

for (const nome of SITE.categorias) {
  const b = criar("button", "", nome);
  b.type = "button";
  b.dataset.cat = nome;
  b.addEventListener("click", () => {
    estado.cat = nome;
    estado.p = 1;
    desenhar();
    b.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  el("filtros").append(b);
}

el("busca").value = estado.q;
el("busca").addEventListener("input", () => {
  estado.q = el("busca").value;
  estado.p = 1;
  desenhar();
});
el("busca-form").addEventListener("submit", (e) => { e.preventDefault(); if (matchMedia("(pointer: coarse)").matches) el("busca").blur(); });
el("limpar").addEventListener("click", () => {
  estado = { q: "", cat: "Todos", p: 1 };
  el("busca").value = "";
  desenhar();
  el("busca").focus();
});

// Guarda onde a pessoa estava antes de abrir uma peça.
el("grade").addEventListener("click", (e) => {
  if (!e.target.closest("a")) return;
  guardar("divulgue:lista", JSON.stringify({ busca: escreverEstado(estado), y: window.scrollY }));
});

desenhar();

// Voltando pelo link "Voltar ao portfólio", retoma a posição.
if (lerGuardado("divulgue:voltar") === "1") {
  guardar("divulgue:voltar", "");
  const lista = JSON.parse(lerGuardado("divulgue:lista") || "null");
  if (lista) window.addEventListener("load", () => window.scrollTo({ top: lista.y, behavior: "instant" }), { once: true });
}
