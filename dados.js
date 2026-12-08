// Tudo que muda na galeria e no contato fica neste arquivo.
const SITE = {
  instagram: "https://www.instagram.com/divulguegravacoes/",
  whatsapp: "11 96837-7421",
  categorias: ["Todos", "Copos e canecas", "Garrafas", "Outras peças"],
  // destaque: true aparece de início; o resto fica em "Ver todos os trabalhos".
  // Imagens: fotos/web/<id>-480.jpg e <id>-1080.jpg
  // corte: true usa o recorte fotos/web/<id>-card.jpg na grade (a ampliação mostra a foto inteira).
  // Marcas legíveis nas fotos. "trabalho" é o id da foto aberta ao tocar na marca; sem ele, a marca fica parada.
  // Sem "logo" aparece o nome escrito. Com logo autorizado: { nome: "X", logo: "fotos/marcas/x.svg" }
  tituloMarcas: "Marcas que já estão em nossos trabalhos",
  marcas: [
    { nome: "Banestes", logo: "fotos/marcas/banestes.png", trabalho: "DF7wlYrxyGA" },
    { nome: "BRDE", logo: "fotos/marcas/brde.png", trabalho: "DBJ4XrLpsxa" },
    { nome: "Forno de Minas", logo: "fotos/marcas/forno.png", trabalho: "DDIBph1J9P3" },
    { nome: "Valgroup", logo: "fotos/marcas/valgroup.png", trabalho: "DAwTdkNpAvJ" },
    { nome: "DHL", logo: "fotos/marcas/dhl.svg", trabalho: "DAqXFfoJf1y" },
    { nome: "ESPM", logo: "fotos/marcas/espm.png", trabalho: "DWB3AOVjjgp" },
    { nome: "Senac", logo: "fotos/marcas/senac.svg" },
    { nome: "Sesc", logo: "fotos/marcas/sesc.png" }
  ],
  // projeto mostrado numa faixa depois dos primeiros trabalhos
  projeto: "DF7wlYrxyGA",
  fotos: [
    {"id": "DWB3AOVjjgp", "categoria": "Garrafas", "nome": "Squeeze preto com logotipo", "destaque": true, "corte": true, "w": 720, "h": 900},
    {"id": "DD0TvXIpUor", "categoria": "Outras peças", "nome": "Caixa para vinho com desenho", "destaque": true, "corte": true, "w": 720, "h": 900},
    {"id": "C451k3Ar6h9", "categoria": "Copos e canecas", "nome": "Copo térmico azul com logotipo", "destaque": true, "corte": true, "w": 720, "h": 900},
    {"id": "DBJ4XrLpsxa", "categoria": "Outras peças", "nome": "Caderno verde com logotipo", "destaque": true, "corte": true, "w": 720, "h": 900},
    {"id": "DF7wlYrxyGA", "categoria": "Outras peças", "nome": "Kit de cadernos e caneta Banestes", "detalhe": "fotos/web/destaque-detalhe.jpg", "destaque": false, "w": 480, "h": 600},
    {"id": "DDIBph1J9P3", "categoria": "Outras peças", "nome": "Caderno vermelho com logotipo", "destaque": false, "w": 480, "h": 600},
    {"id": "DDIvAONpZgQ", "categoria": "Copos e canecas", "nome": "Copos altos com arte de evento", "destaque": false, "w": 480, "h": 600},
    {"id": "DD0UWjFJMt9", "categoria": "Outras peças", "nome": "Kit churrasco com logotipo", "destaque": false, "w": 480, "h": 600},
    {"id": "DXK1O-jjjzB", "categoria": "Garrafas", "nome": "Garrafa térmica azul com marca", "destaque": false, "w": 480, "h": 640},
    {"id": "DAwTdkNpAvJ", "categoria": "Copos e canecas", "nome": "Copos com tampa e frase", "destaque": false, "w": 480, "h": 539},
    {"id": "DBhJjyMxO8v", "categoria": "Garrafas", "nome": "Garrafa térmica preta com brasão", "destaque": false, "w": 480, "h": 600},
    {"id": "DBJ4vJRpYRD", "categoria": "Copos e canecas", "nome": "Copo de fibra com logotipo", "destaque": false, "w": 480, "h": 566},
    {"id": "DD0T-IspqDR", "categoria": "Copos e canecas", "nome": "Canecas transparentes com logotipo", "destaque": false, "w": 480, "h": 600},
    {"id": "DDKV_MVJhV9", "categoria": "Copos e canecas", "nome": "Copo retrátil com logotipo", "destaque": false, "w": 480, "h": 480},
    {"id": "DWfMGnrDkXR", "categoria": "Copos e canecas", "nome": "Copos térmicos com nome e escudo", "destaque": false, "w": 480, "h": 496},
    {"id": "DDIv3wvJHvZ", "categoria": "Copos e canecas", "nome": "Copos coloridos com arte de evento", "destaque": false, "w": 480, "h": 600},
    {"id": "DCAdmqkpnV9", "categoria": "Garrafas", "nome": "Squeezes brancos com marca", "destaque": false, "w": 480, "h": 600},
    {"id": "DDIBdpJpT0R", "categoria": "Garrafas", "nome": "Garrafa escura com arte colorida", "destaque": false, "w": 480, "h": 480},
    {"id": "DAqVzLKJ0nh", "categoria": "Garrafas", "nome": "Squeeze laranja com arte", "destaque": false, "w": 480, "h": 480},
    {"id": "DAqXFfoJf1y", "categoria": "Outras peças", "nome": "Caderno preto com arte", "destaque": false, "w": 480, "h": 600},
    {"id": "C451JMtLUqb", "categoria": "Copos e canecas", "nome": "Canecas brancas com arte colorida", "destaque": false, "w": 480, "h": 480},
  ],
};

if (typeof module !== "undefined") module.exports = SITE;
