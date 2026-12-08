function linkOrcamento(whatsapp, instagram, trabalho) {
  let numero = String(whatsapp || "").replace(/\D/g, "").replace(/^0+/, "");
  // DDD + número tem 10 ou 11 dígitos; falta o código do Brasil.
  if (numero.length === 10 || numero.length === 11) numero = "55" + numero;
  if (!/^55\d{10,11}$/.test(numero)) return instagram;
  const texto = trabalho
    ? `Olá! Vi o trabalho ${trabalho} no site da Divulgue. Tenho uma peça semelhante e quero saber se dá para personalizá-la. Posso enviar uma foto?`
    : "Olá! Vi o site da Divulgue e gostaria de um orçamento de personalização. Posso enviar a foto da peça, a arte e a quantidade?";
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

function filtrarFotos(fotos, categoria) {
  return categoria === "Todos" ? fotos : fotos.filter((f) => f.categoria === categoria);
}

// minúsculas e sem acento, para a busca
function normalizar(texto) {
  return String(texto || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

// Cada palavra digitada precisa aparecer no nome, na categoria, no material, na descrição ou na marca ligada ao trabalho.
function buscarFotos(fotos, termo, marcas = []) {
  const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
  if (!palavras.length) return fotos;
  return fotos.filter((f) => {
    const nomesMarcas = marcas.filter((m) => m.trabalho === f.id).map((m) => m.nome);
    const alvo = normalizar([f.nome, f.categoria, f.material, f.acabamento, f.descricao, ...nomesMarcas].join(" "));
    return palavras.every((p) => alvo.includes(p));
  });
}

function paginar(lista, pagina, porPagina = 12) {
  const total = Math.max(1, Math.ceil(lista.length / porPagina));
  const atual = Math.min(total, Math.max(1, Math.floor(Number(pagina)) || 1));
  return { itens: lista.slice((atual - 1) * porPagina, atual * porPagina), atual, total };
}

function lerEstado(query, categorias) {
  const p = new URLSearchParams(query);
  const cat = p.get("cat");
  return { q: p.get("q") || "", cat: categorias.includes(cat) ? cat : "Todos", p: Math.max(1, Math.floor(Number(p.get("p"))) || 1) };
}

function escreverEstado({ q, cat, p }) {
  const busca = new URLSearchParams();
  if (q) busca.set("q", q);
  if (cat && cat !== "Todos") busca.set("cat", cat);
  if (p > 1) busca.set("p", p);
  const texto = busca.toString();
  return texto ? `?${texto}` : "";
}

// mesma categoria primeiro, sem repetir a peça aberta
function relacionados(fotos, foto, limite = 4) {
  return fotos.filter((f) => f.id !== foto.id && f.categoria === foto.categoria).slice(0, limite);
}

if (typeof module !== "undefined") module.exports = { linkOrcamento, filtrarFotos, normalizar, buscarFotos, paginar, lerEstado, escreverEstado, relacionados };
