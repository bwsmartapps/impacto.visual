/**
 * TEXTOS E CONTATOS DO SITE
 * -------------------------------------------------------------
 * Quase tudo o que aparece na página está aqui.
 * Para mudar um texto, troque só o que está entre aspas e salve.
 * Não apague as vírgulas, aspas ou chaves { } [ ].
 */

export const empresa = {
  nome: 'Impacto Visual',
  descricaoCurta: 'Merchandising e execução no ponto de venda',
  regiao: 'Rolândia e região',
  cidade: 'Rolândia',
  estado: 'PR',
  // Texto que aparece no Google e ao compartilhar o link
  descricaoSeo:
    'Promotores e repositores de equipe própria para sua marca nos supermercados de Rolândia e região: exposição, reposição, gôndolas, pontos extras e PDV.',
};

export const contato = {
  // Só números, com DDI 55 + DDD. Usado nos links de WhatsApp e telefone.
  telefoneNumeros: '5543912345678',
  // Como o telefone aparece escrito na página
  telefoneExibicao: '(43) 91234-5678',
  email: 'adm.impactovisual@gmail.com',
  // Mensagem que já vem escrita quando a pessoa abre o WhatsApp
  mensagemWhatsApp: 'Olá, Impacto Visual. Quero uma proposta de merchandising para a minha marca.',
};

export const linkWhatsApp = (texto = contato.mensagemWhatsApp) =>
  `https://wa.me/${contato.telefoneNumeros}?text=${encodeURIComponent(texto)}`;

export const hero = {
  titulo: 'Sua marca na frente e a gôndola sempre cheia',
  subtitulo: 'Promotores e repositores de equipe própria para a sua marca nos supermercados de Rolândia e região.',
  botaoPrincipal: 'Pedir proposta',
  botaoSecundario: 'Ver serviços',
  legendaComparacao: 'Arraste para ver o antes e o depois',
};

export const servicos = {
  titulo: 'O que fazemos na gôndola',
  itens: [
    { nome: 'Exposição', texto: 'Produtos de frente, alinhados e no espaço do planograma.' },
    { nome: 'Reposição', texto: 'Prateleira sempre abastecida, com rodízio por validade.' },
    { nome: 'Organização de gôndolas', texto: 'Prateleira limpa, preço conferido e itens agrupados.' },
    { nome: 'Pontos extras', texto: 'Montagem e manutenção de pontas, ilhas e displays.' },
    { nome: 'Materiais de PDV', texto: 'Réguas, wobblers, stoppers e cartazes instalados.' },
  ],
};

/**
 * GALERIA DE TRABALHOS
 * As fotos ficam em src/assets/imagens/galeria/
 * - arquivo: nome exato do arquivo da foto
 * - legenda: texto curto embaixo da foto
 * - descricao: o que aparece na foto (para quem usa leitor de tela)
 * - larga: true deixa a foto ocupando duas colunas no computador
 */
export const galeria = {
  titulo: 'Trabalho na loja',
  fotos: [
    {
      arquivo: '01-ilha.png',
      legenda: 'Ilha promocional',
      descricao: 'Pilha de caixas de produto sobre palete, com placa de oferta verde-limão',
      larga: true,
    },
    {
      arquivo: '02-ponto-extra.png',
      legenda: 'Ponta de gôndola',
      descricao: 'Ponta de gôndola com painel de oferta e prateleiras de uma só marca',
      larga: false,
    },
    {
      arquivo: '03-reposicao.png',
      legenda: 'Reposição',
      descricao: 'Caixa de reposição aberta na prateleira, completando a fileira de galões',
      larga: false,
    },
    {
      arquivo: '04-bebidas.png',
      legenda: 'Corredor de bebidas',
      descricao: 'Gôndola de bebidas com garrafas e latas alinhadas por sabor e preços na régua',
      larga: true,
    },
    {
      arquivo: '05-mercearia.png',
      legenda: 'Mercearia',
      descricao: 'Gôndola de mercearia com caixas e pacotes organizados por marca e tamanho',
      larga: true,
    },
    {
      arquivo: '06-materiais-pdv.png',
      legenda: 'Materiais de PDV',
      descricao: 'Régua de gôndola verde-limão, wobbler de lançamento e stopper na prateleira',
      larga: false,
    },
  ],
};

export const comoFunciona = {
  titulo: 'Como funciona',
  etapas: [
    { nome: 'Diagnóstico', texto: 'Você indica lojas e produtos. Avaliamos como sua marca está hoje.' },
    { nome: 'Roteiro', texto: 'Definimos lojas, frequência e tarefas de cada visita.' },
    { nome: 'Execução', texto: 'Nossa equipe, uniformizada e treinada, vai a campo.' },
    { nome: 'Acompanhamento', texto: 'Você recebe fotos de antes e depois de cada visita.' },
  ],
};

// Exemplo de relatório mostrado ao lado das etapas (dados ilustrativos)
export const relatorioExemplo = {
  loja: 'Supermercado Central · Loja 3',
  data: 'Terça, 9 de dezembro',
  linhas: [
    { rotulo: 'Entrada', valor: '07:42' },
    { rotulo: 'Saída', valor: '09:15' },
    { rotulo: 'Itens repostos', valor: '48' },
    { rotulo: 'Rupturas corrigidas', valor: '3 de 3' },
    { rotulo: 'Ponto extra', valor: 'Ponta de gôndola' },
  ],
};

export const paraMarcas = {
  titulo: 'Promotor terceirizado, sem dor de cabeça',
  texto: 'Para indústrias e distribuidores que vendem em supermercados de Rolândia e região.',
  pontos: [
    { nome: 'Equipe própria', texto: 'Contratada, treinada e supervisionada por nós.' },
    { nome: 'Um só contato', texto: 'Uma pessoa responde por todas as suas lojas.' },
    { nome: 'Sem custo fixo', texto: 'Sem contratar, treinar ou cobrir faltas.' },
  ],
};

// Foto e dados do dono (foto em src/assets/imagens/dono.jpg)
export const dono = {
  nome: 'Rafael Luz', // aparece embaixo da foto
  cargo: 'Proprietário da Impacto Visual',
  descricaoFoto: 'Rafael Luz, proprietário da Impacto Visual, sorrindo, de terno e gravata pretos',
};

export const duvidas = {
  titulo: 'Dúvidas',
  itens: [
    {
      pergunta: 'Quais cidades vocês atendem?',
      resposta: 'Rolândia e região. Mande sua lista de lojas e confirmamos a cobertura.',
    },
    {
      pergunta: 'Promotor fixo ou roteiro?',
      resposta: 'O fixo fica numa loja todos os dias. No roteiro, um promotor atende várias lojas em dias combinados.',
    },
    {
      pergunta: 'Como acompanho o trabalho?',
      resposta: 'Por fotos de antes e depois e pelo horário de cada visita.',
    },
    {
      pergunta: 'Quanto custa?',
      resposta: 'Depende das lojas, da frequência e das tarefas. Mande esses dados e enviamos a proposta.',
    },
  ],
};

export const chamadaContato = {
  titulo: 'Peça sua proposta',
  texto: 'Diga quais lojas e produtos quer atender.',
};
