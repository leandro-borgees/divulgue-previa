const el = (id) => document.getElementById(id);
const ampliada = el("ampliada");
let categoria = "Todos";
let todos = false;
let origem = null;

function cartao(foto) {
  const li = document.createElement("li");
  const botao = document.createElement("button");
  botao.type = "button";
  botao.dataset.id = foto.id;
  const img = document.createElement("img");
  img.loading = "lazy";
  img.width = foto.w;
  img.height = foto.h;
  img.alt = ""; // o nome logo abaixo já descreve o botão
  img.sizes = "(max-width: 700px) 50vw, 280px";
  if (foto.corte) {
    img.src = `fotos/web/${foto.id}-card.jpg`;
  } else {
    img.srcset = `fotos/web/${foto.id}-480.jpg 480w, fotos/web/${foto.id}-1080.jpg 1080w`;
    img.src = `fotos/web/${foto.id}-480.jpg`;
  }
  const nome = document.createElement("span");
  nome.textContent = foto.nome;
  const quadro = document.createElement("span");
  quadro.className = "quadro";
  const lupa = document.createElement("span");
  lupa.className = "detalhes";
  lupa.textContent = "Ver detalhes →";
  lupa.setAttribute("aria-hidden", "true");
  quadro.append(img);
  nome.className = "legenda";
  botao.append(quadro, nome, lupa);
  botao.addEventListener("click", () => abrir(foto, botao));
  li.append(botao);
  return li;
}

function abrir(foto, botao) {
  origem = botao;
  const img = el("ampliada-img");
  img.removeAttribute("src"); // não mostrar a foto anterior
  img.src = `fotos/web/${foto.id}-1080.jpg`;
  img.alt = foto.nome;
  el("ampliada-nome").textContent = foto.nome;
  el("ampliada-pedir").href = linkOrcamento(SITE.whatsapp, SITE.instagram, foto.nome);
  const detalhe = el("ampliada-detalhe");
  detalhe.hidden = !foto.detalhe;
  if (foto.detalhe) detalhe.querySelector("img").src = foto.detalhe;
  ampliada.showModal();
}
ampliada.addEventListener("close", () => origem && origem.focus());

function desenhar() {
  const daCategoria = filtrarFotos(SITE.fotos, categoria);
  // De início só os destaques; com filtro ou "ver todos", a categoria inteira.
  const lista = todos || categoria !== "Todos" ? daCategoria : daCategoria.filter((f) => f.destaque);
  el("galeria").replaceChildren(...lista.map(cartao));
  el("ver-todos").hidden = lista.length === daCategoria.length;
  for (const b of el("filtros").children) b.setAttribute("aria-pressed", String(b.textContent === categoria));
}

function mostrarMarcas() {
  if (!SITE.tituloMarcas || !SITE.marcas.length) return;
  el("marcas-titulo").textContent = SITE.tituloMarcas;
  el("marcas-lista").replaceChildren(...SITE.marcas.map((marca) => {
    const li = document.createElement("li");
    let sinal;
    if (marca.logo) {
      sinal = document.createElement("img");
      sinal.src = marca.logo;
      sinal.alt = marca.nome;
      sinal.loading = "lazy";
    } else {
      sinal = document.createElement("span");
      sinal.textContent = marca.nome;
    }
    const foto = SITE.fotos.find((f) => f.id === marca.trabalho);
    if (!foto) {
      li.append(sinal);
      return li;
    }
    const botao = document.createElement("button");
    botao.type = "button";
    botao.title = "Ver trabalho";
    botao.setAttribute("aria-label", `Ver trabalho: ${marca.nome}`);
    botao.append(sinal);
    botao.addEventListener("click", () => abrir(foto, botao));
    li.append(botao);
    return li;
  }));
  el("marcas").hidden = false;
}
mostrarMarcas();

for (const nome of SITE.categorias) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = nome;
  b.addEventListener("click", () => { categoria = nome; desenhar(); });
  el("filtros").append(b);
}

el("ver-todos").addEventListener("click", () => {
  const antes = el("galeria").children.length;
  todos = true;
  desenhar();
  el("galeria").children[antes]?.querySelector("button").focus();
});

el("projeto-abrir").addEventListener("click", () => abrir(SITE.fotos.find((f) => f.id === SITE.projeto), el("projeto-abrir")));

for (const a of document.querySelectorAll(".geral")) a.href = linkOrcamento(SITE.whatsapp, SITE.instagram);

// Menu do celular. Sem JavaScript os links ficam visíveis.
const abrirMenu = el("abrir-menu");
const topo = document.querySelector(".topo");
function menu(aberto) {
  topo.classList.toggle("aberto", aberto);
  abrirMenu.setAttribute("aria-expanded", String(aberto));
}
abrirMenu.hidden = false;
topo.classList.add("com-js");
abrirMenu.addEventListener("click", () => menu(abrirMenu.getAttribute("aria-expanded") !== "true"));
el("menu").addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && topo.classList.contains("aberto")) { menu(false); abrirMenu.focus(); }
});

// Entrada discreta das seções de baixo, uma vez cada.
if ("IntersectionObserver" in window) {
  const olho = new IntersectionObserver((itens) => {
    for (const item of itens) {
      if (!item.isIntersecting) continue;
      item.target.classList.add("entrou");
      olho.unobserve(item.target);
    }
  }, { rootMargin: "0px 0px -40px" });
  for (const alvo of document.querySelectorAll("#trabalhos .titulo, .como .miolo, .duvidas .miolo, .contato .miolo")) olho.observe(alvo);
}

desenhar();
