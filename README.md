# Impacto Visual · Landing page

Site de uma página da Impacto Visual, empresa de merchandising e execução no ponto de venda (supermercados).

**Stack:** [Astro](https://astro.build) 7, porque gera HTML estático puro, com quase nenhum JavaScript e otimização automática de imagens, e publica sem configuração na Vercel ou na Netlify.

Resultado no Lighthouse (build local, celular e desktop, versão Liquid Glass): Performance 100, Acessibilidade 100, Boas práticas 100, SEO 100.

---

## Como atualizar o conteúdo

Você não precisa saber programar para trocar textos, contatos ou imagens. São só três lugares.

### 1. Textos, telefone e e-mail

Abra o arquivo **`src/data/site.ts`**. Todo o texto da página está nele, na ordem em que aparece no site.

- Troque só o que está **entre aspas**. Exemplo: `titulo: 'Dúvidas comuns'` → `titulo: 'Perguntas frequentes'`.
- Não apague as aspas, as vírgulas no fim das linhas nem os símbolos `{ } [ ]`.
- Se o texto tiver apóstrofo (como em *d'água*), escreva `d\'água`.
- **Telefone:** mude nos dois campos: `telefoneNumeros` (só números, com 55 e DDD, ex.: `5543999998888`) e `telefoneExibicao` (como aparece escrito, ex.: `(43) 99999-8888`). O link do WhatsApp usa o primeiro.
- **E-mail:** campo `email`.
- **Serviços, etapas e dúvidas:** são listas. Para acrescentar um item, copie um bloco inteiro `{ ... },` e cole logo abaixo, mudando os textos. Para tirar, apague o bloco inteiro.

### 2. Imagens

As imagens ficam em **`src/assets/imagens/`**. As do serviço ainda são ilustrações provisórias.

**Foto do dono:** `dono.jpg` (vertical 4:5). Para mostrar o nome embaixo da foto, preencha `nome` no bloco `dono` do `src/data/site.ts`.

**Comparador do topo** (foto de antes e depois da mesma gôndola):

| Arquivo | Formato ideal |
| --- | --- |
| `gondola-antes.png` | Horizontal 5:4, mínimo 1500 × 1200 px |
| `gondola-depois.png` | Mesma foto, mesmo ângulo e enquadramento |

**Galeria de trabalhos** (pasta `src/assets/imagens/galeria/`):

1. Coloque a foto na pasta (pode ser `.jpg`, `.png` ou `.webp`, de qualquer tamanho).
2. No `src/data/site.ts`, no bloco `galeria`, escreva o nome exato do arquivo em `arquivo`, uma legenda curta em `legenda` e o que aparece na foto em `descricao`.
3. `larga: true` deixa a foto ocupando duas colunas no computador. Para a grade ficar sem buracos, mantenha o padrão atual: uma larga e uma estreita por fileira.
4. Para tirar uma foto, apague o bloco `{ ... },` dela. Fotos que estão na pasta mas não na lista não aparecem.

Não precisa reduzir o tamanho das fotos: o site gera versões leves sozinho.

**Imagem de compartilhamento** (WhatsApp, LinkedIn): `public/og.jpg` (1200 × 630 px). Troque quando tiver as fotos reais.

### 3. Endereço do site

Hoje o site está em **https://bwsmartapps.github.io/impacto.visual/**.

Quando tiver o domínio próprio, abra **`astro.config.mjs`** e troque duas linhas: `SITE_URL` pelo domínio (ex.: `'https://impactovisual.com.br'`) e `BASE` por `'/'`. Depois configure o domínio no GitHub em Settings → Pages → Custom domain.

### Ver as mudanças no seu computador

Precisa do [Node.js](https://nodejs.org) 22 ou mais novo.

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:4321 e atualiza sozinho ao salvar
```

---

## Publicar

O site é publicado sozinho no **GitHub Pages**: cada alteração enviada para a branch `main` dispara o processo em `.github/workflows/deploy.yml`, que gera o site e coloca no ar em cerca de 1 a 2 minutos. Dá para acompanhar na aba **Actions** do repositório.

Também funciona na Vercel ou na Netlify sem configuração (troque `BASE` por `'/'` no `astro.config.mjs`).

---

## Imagens provisórias e prompts para gerar com IA

Nesta versão não havia uma ferramenta de geração de imagens por IA conectada, então as imagens provisórias são ilustrações feitas em código (gôndola, ilha, ponta de gôndola, reposição, bebidas, mercearia e materiais de PDV), já nas cores da marca. Se quiser trocar por imagens de IA antes das fotos reais, use estes prompts (Midjourney, ChatGPT/DALL·E, Gemini, Firefly etc.) e salve com os nomes da tabela acima:

- **gondola-depois / galeria:** *Fotografia realista de uma gôndola de supermercado vista de frente, quatro prateleiras totalmente abastecidas, produtos alinhados de frente e agrupados por cor, etiquetas de preço alinhadas na régua, um wobbler circular verde-limão #B5FF00 pendurado na prateleira, luz fria de supermercado, fundo escuro #1C1C1C nas bordas, sem marcas reais, sem texto legível, sem logotipos, proporção 5:4.*
- **gondola-antes:** *A mesma gôndola, mesmo ângulo e enquadramento, agora desorganizada: espaços vazios nas prateleiras, produtos tombados e empurrados para o fundo, itens misturados, etiquetas tortas ou faltando, uma caixa de papelão aberta no chão, sem marcas reais, sem texto legível, proporção 5:4.*
- **ponto-extra:** *Ponta de gôndola em corredor de supermercado, painel superior verde-limão #B5FF00, prateleiras cheias de um único produto, caixas de embarque na base, corredor desfocado ao fundo, luz suave vinda de cima, sem marcas reais, sem texto legível, proporção 4:5.*
- **materiais-pdv:** *Close de prateleira de supermercado com régua de gôndola verde-limão #B5FF00, wobbler redondo e stopper saindo da prateleira, produtos cortados na parte de cima do quadro, fundo escuro, fotografia de produto realista, sem marcas reais, sem texto legível, proporção 4:5.*

---

## Para quem for mexer no código

- `src/components/`: uma seção por arquivo (Hero, Servicos, Galeria, ComoFunciona, ParaMarcas, Duvidas, Contato, Header, Footer).
- `src/styles/global.css`: cores, tipografia, espaçamentos e animações. As cores da marca são `--lime` (#B5FF00) e `--ink` (#1C1C1C).
- Visual **Liquid Glass**: a barra do topo, os painéis, as cápsulas de legenda e o formulário são de vidro (`.glass`, `.glass-strong`, `.glass-light` no `global.css`), feitos com `backdrop-filter`. Atrás de tudo fica a foto `gondola-depois.png` em miniatura, ampliada e desfocada; ao trocar essa foto pela real, o fundo muda junto. Quem ativa "reduzir transparência" ou "aumentar contraste" no aparelho recebe superfícies sólidas.
- O design anterior (seções claras e grafite, sem vidro) está guardado na branch `backup/design-original`.
- Fonte: Archivo (variável, com eixo de largura), hospedada no próprio site pela API de fontes do Astro, com fonte reserva ajustada para não deslocar o layout.
- Animações de entrada usam animações guiadas pela rolagem (`animation-timeline: view()`), só em CSS, ativadas apenas quando o navegador suporta e quando a pessoa não pediu movimento reduzido. Sem suporte, o conteúdo aparece parado.
- Menu: um único `<nav>` que vira popover nativo quando os links não cabem (sem ponto de quebra fixo).
- Comparador antes/depois: `<input type="range">` nativo, funciona por toque, mouse e teclado.
- Formulário de contato: não precisa de servidor. Junta os campos e abre o WhatsApp com a mensagem pronta.
- Boas práticas seguidas a partir do [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) e do [unslop](https://github.com/heydamir/unslop) (CC BY 4.0, de Damir Sokolovsky).
- Licença da fonte Archivo: `src/assets/fonts/LICENSE-Archivo.txt` (SIL Open Font License).
