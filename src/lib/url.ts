// Monta caminhos respeitando a pasta onde o site está publicado
// (ex.: /impacto.visual/ no GitHub Pages, ou / num domínio próprio).
export const url = (caminho = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${caminho.replace(/^\//, '')}`;
