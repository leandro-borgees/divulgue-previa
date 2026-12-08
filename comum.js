// O que as três páginas compartilham: cartão de peça, WhatsApp, menu e entradas.
const el = (id) => document.getElementById(id);
const pecaPorId = (id) => SITE.fotos.find((f) => f.id === id);
const urlPeca = (foto) => `projeto.html?id=${encodeURIComponent(foto.id)}`;

function criar(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

// Foto que não carrega vira um aviso no próprio quadro.
function vigiarImagem(img) {
  img.addEventListener("error", () => img.parentElement.classList.add("sem-foto"));
}

function imagemPeca(foto, { sizes, adiar = true } = {}) {
  const img = document.createElement("img");
  img.loading = adiar ? "lazy" : "eager";
  img.width = foto.w;
  img.height = foto.h;
  img.alt = ""; // o nome do cartão já descreve o link
  vigiarImagem(img);
  if (foto.corte) {
    img.src = `fotos/web/${foto.id}-card.jpg`;
  } else {
    img.sizes = sizes || "(max-width: 700px) 50vw, 300px";
    img.srcset = `fotos/web/${foto.id}-480.jpg 480w, fotos/web/${foto.id}-1080.jpg 1080w`;
    img.src = `fotos/web/${foto.id}-480.jpg`;
  }
  return img;
}

function cartaoPeca(foto, opcoes) {
  const li = criar("li");
  const a = criar("a", "cartao");
  a.href = urlPeca(foto);
  a.dataset.id = foto.id;
  const quadro = criar("span", "quadro");
  quadro.append(imagemPeca(foto, opcoes));
  const texto = criar("span", "texto");
  const ver = criar("span", "ver", "Ver trabalho");
  ver.setAttribute("aria-hidden", "true");
  texto.append(criar("span", "categoria", foto.categoria), criar("span", "nome", foto.nome), ver);
  a.append(quadro, texto);
  li.append(a);
  return li;
}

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
abrirMenu.addEventListener("click", (e) => {
  const abrindo = abrirMenu.getAttribute("aria-expanded") !== "true";
  menu(abrindo);
  if (abrindo && e.detail === 0) el("menu").querySelector("a").focus(); // detail 0: teclado
});
el("menu").addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && topo.classList.contains("aberto")) { menu(false); abrirMenu.focus(); }
});

// Entrada discreta, uma vez cada. O conteúdo nunca fica escondido esperando o script.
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
