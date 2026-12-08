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

if (typeof module !== "undefined") module.exports = { linkOrcamento, filtrarFotos };
