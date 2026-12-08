// Página inicial: faixa de marcas e vitrine compacta.
function mostrarMarcas() {
  if (!SITE.tituloMarcas || !SITE.marcas.length) return;
  el("marcas-titulo").textContent = SITE.tituloMarcas;
  el("marcas-lista").replaceChildren(...SITE.marcas.map((marca) => {
    const li = criar("li");
    let sinal;
    if (marca.logo) {
      sinal = document.createElement("img");
      sinal.src = marca.logo;
      sinal.alt = marca.nome;
      sinal.loading = "lazy";
    } else {
      sinal = criar("span", "", marca.nome);
    }
    const foto = pecaPorId(marca.trabalho);
    if (!foto) {
      li.append(sinal);
      return li;
    }
    const link = criar("a");
    link.href = urlPeca(foto);
    link.title = "Ver trabalho";
    link.setAttribute("aria-label", `Ver trabalho: ${marca.nome}`);
    link.append(sinal);
    li.append(link);
    return li;
  }));
  el("marcas").hidden = false;
}

function mostrarVitrine() {
  const pecas = SITE.vitrine.map(pecaPorId).filter(Boolean);
  el("vitrine").replaceChildren(...pecas.map((foto, i) => {
    const li = cartaoPeca(foto, { sizes: "(max-width: 700px) 100vw, 480px" });
    // a faixa larga mostra o detalhe da aplicação
    if (i === 3 && foto.detalhe) {
      const img = li.querySelector("img");
      img.removeAttribute("srcset");
      img.src = foto.detalhe;
    }
    return li;
  }));
}

mostrarMarcas();
mostrarVitrine();
// Quem sai da inicial abre o portfólio do começo, não da última busca.
try { sessionStorage.removeItem("divulgue:lista"); } catch { /* sem armazenamento */ }
