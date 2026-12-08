// Página de um trabalho: ?id= escolhe a peça em dados.js.
const foto = pecaPorId(new URLSearchParams(location.search).get("id"));

// Volta para os mesmos resultados de onde a pessoa saiu.
try {
  const lista = JSON.parse(sessionStorage.getItem("divulgue:lista") || "null");
  for (const a of document.querySelectorAll(".voltar")) {
    if (lista) a.href = `portfolio.html${lista.busca}`;
    a.addEventListener("click", () => sessionStorage.setItem("divulgue:voltar", "1"));
  }
} catch { /* sem armazenamento: o link abre o portfólio do início */ }

if (!foto) {
  el("nao-achou").hidden = false;
  document.title = "Trabalho não encontrado | Divulgue Gravações";
} else {
  el("peca").hidden = false;
  document.title = `${foto.nome} | Divulgue Gravações`;
  document.querySelector('meta[name="description"]').content = `${foto.nome}. ${foto.descricao}`;
  el("nome").textContent = foto.nome;
  for (const campo of ["descricao", "material", "acabamento"]) el(campo).textContent = foto[campo];
  el("categoria").textContent = foto.categoria;
  el("categoria").href = `portfolio.html${escreverEstado({ cat: foto.categoria })}`;
  el("pedir").href = linkOrcamento(SITE.whatsapp, SITE.instagram, foto.nome);
  // o botão do cabeçalho, sempre à vista, também leva o nome desta peça
  document.querySelector(".topo .geral").href = el("pedir").href;

  const imagens = [{ src: `fotos/web/${foto.id}-1080.jpg`, alt: foto.nome, rotulo: "Foto do trabalho" }];
  if (foto.detalhe) imagens.push({ src: foto.detalhe, alt: `Detalhe da aplicação: ${foto.nome}`, rotulo: "Detalhe da aplicação" });

  const principal = el("principal");
  vigiarImagem(principal);
  let aberta = imagens[0];
  function mostrar(imagem) {
    aberta = imagem;
    principal.parentElement.classList.remove("sem-foto");
    principal.src = imagem.src;
    principal.alt = imagem.alt;
    for (const b of el("miniaturas").children) b.setAttribute("aria-pressed", String(b.dataset.src === imagem.src));
  }
  if (imagens.length > 1) {
    el("miniaturas").hidden = false;
    el("miniaturas").replaceChildren(...imagens.map((imagem) => {
      const b = criar("button");
      b.type = "button";
      b.dataset.src = imagem.src;
      b.setAttribute("aria-label", imagem.rotulo);
      const img = document.createElement("img");
      img.src = imagem.src;
      img.alt = "";
      b.append(img);
      b.addEventListener("click", () => mostrar(imagem));
      return b;
    }));
  }
  mostrar(imagens[0]);

  el("ampliar").addEventListener("click", () => {
    el("zoom-img").src = aberta.src;
    el("zoom-img").alt = aberta.alt;
    el("zoom").showModal();
  });
  el("zoom").addEventListener("click", () => el("zoom").close());

  const outras = relacionados(SITE.fotos, foto);
  if (outras.length) {
    el("relacionados").hidden = false;
    el("relacionados-grade").replaceChildren(...outras.map((f) => cartaoPeca(f)));
  }
}
