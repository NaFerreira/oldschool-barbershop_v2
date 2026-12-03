# Design Brief — OldSchool Barbershop

> **Rebranding “A casa do Daniel”**
> Pipeline AGENTS.md: Taste Skill (direção) → PonyTail (implementação) → Impeccable (auditoria).
> Data: 02/12/2026 · **Status: aguardando aprovação da Etapa 1.**

---

## 0. Decisões já tomadas

| Decisão | Escolha |
|---|---|
| Direção | Plano **Place** da Taste Skill (página de lugar, fotográfica, sem efeitos) |
| Contato | **Dados reais** mantidos (WhatsApp, endereço, CEP) — exceção documentada à regra 9 |
| Serviços/horários | **Placeholder marcado** no código (`PLACEHOLDER` + `data-assumed`), sem rótulo visível |
| Beer Festival | História **confirmada pelo Daniel**; deixa de ser provisória |
| Stack | Astro 7.4.13 + Tailwind 4.3.5, no sistema atual; **sem copiar o kit** `system.css/js` da skill |

**Tipo:** `place` (barbearia). `<html data-type="place">`, `<meta name="page-kind" content="place">`, `<meta name="site-kind" content="other">`.
**Ação principal:** agendar corte no WhatsApp. **Ação secundária:** como chegar.

---

## 1. Conceito

**“A casa do Daniel.”** O site não é um cartaz de barbearia nem um template escuro: é a casa de um barbeiro de 48 anos que ama rock, vinil, carros antigos e Star Wars, tem uma cervejeira, uma mesa de bilhar, um fliperama e uma varanda para o charuto.

A página deve parecer que a pessoa entrou no salão: madeira, papel, azul de placa, luz quente, paredes cheias. O azul do logo é a assinatura; o resto é foto real, tipografia calma e espaço.

**Uma frase de direção:** “Menos cenário de barbearia, mais a casa real do Daniel.”

---

## 2. Deal (linha 2 do plano)

- **Paleta:** `brand` com as cores do cliente — osso `#F2EBDD`, tinta `#17130F`, azul do logo `#0098D8`, âmbar `#C08A3E`, ferrugem `#8E3B2A`, fumaça `#6E675C`.
  **Por que:** o azul elétrico é a única cor que já existe na marca (logo, banner, placa); o osso/tinta/âmbar vêm da madeira, do vinil, da cerveja e do papel da casa. As paletas padrão da skill (oxblood, steel, signal red) brigam com o logo.
- **Tipografia:** **Instrument Sans** (display 400; texto 400/500). Uma família só; o serifado vitoriano fica no logo. É o antídoto ao Anton.
  *Alternativa, se você vetar:* Lora (display) + Nunito Sans (texto).
- **Herói:** place hero impresso (não sorteado): split 6/6, texto à esquerda, retrato do Daniel à direita. Um botão, um fato.
- **Grounds:** um fundo osso; uma faixa de superfície; **uma única faixa escura** (Beer Festival). Nav pode ser tinta.
- **Efeito:** nenhum (place). Sem grain, gradiente, print, glass, cena, loop, contador, diagrama, abas ou accordion.
- **Momentos:** um momento foto-led em “A casa” (`picture-develops`; se a skill sortear `photo-chapters`, o brief volta para aprovação) + um momento de tipo (`address`) na visita.
- **Cena:** nenhuma.

---

## 3. Dials

| Dial | Valor | O que significa |
|---|---|---|
| **VARIANCE** | **4/10** | Assimetria controlada: herói 6/6, trio de tamanhos diferentes, uma faixa escura. Sem tilt, stagger ou colagem. |
| **MOTION** | **3/10** | Entrada do herói uma vez, hover (zoom 1.03, lift 2px, sublinhado, passo/press) e um momento. Nada de scroll reveal/parallax. |
| **DENSITY** | **4/10** | Ar generoso, listas em 16px, 6 telas. A oferta é densa, mas legível; o resto respira. |

---

## 4. Paleta

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `--g-main` | `#F2EBDD` | Fundo principal (osso) | tinta 15,6:1 |
| `--g-alt` | `#E7DECD` | Painel da visita, faixas | tinta ~13,5:1 |
| `--ink` | `#17130F` | Texto, nav, faixa escura | — |
| `--paper` | `#FBF7EE` | Texto sobre tinta | 17:1 |
| `--muted` | `#6E675C` | Texto secundário | 4,7:1 no osso |
| `--accent` | `#0098D8` | Azul do logo: gráficos grandes, botão, faixa escura | 6,1:1 na tinta; **2,7:1 no osso (não usar em texto pequeno)** |
| `--accent-ink` | `#006A96` | Links e texto pequeno no osso | 5,1:1 no osso; 4,6:1 no painel |
| `--amber` | `#C08A3E` | Cerveja/madeira: detalhe grande, nunca texto pequeno | 2,6:1 no osso (só decorativo) |
| `--rust` | `#8E3B2A` | Ferrugem/vinil: texto pequeno e detalhe | 6,3:1 no osso |
| `--line` | `rgb(23 19 15 / 0.12)` | Fios no fundo claro | — |
| `--line-dark` | `rgb(245 245 243 / 0.16)` | Fios na faixa escura | — |

**Regras de cor**
- Azul `#0098D8` só em áreas grandes, ícones/botão e na faixa escura. Texto pequeno usa `--accent-ink`.
- Botão primário: fundo `--accent`, texto `--ink` (5,7:1). Hover: fundo `--ink`, texto `--paper`. Press: desce 1px.
- Foco: `--accent-ink` no claro, `--accent` no escuro. Anel de 2px, offset 3px.
- Seleção: fundo `--accent`, texto `--ink`.
- A faixa do Beer Festival é a única seção escura. Nav em tinta sólida (sem blur/transparência).

---

## 5. Tipografia

- **Família:** Instrument Sans (Google Fonts, via `astro:assets` `Font`).
- **Pesos:** 400 (display e texto), 500 (botões e labels).
- **Display:** sentence case, tracking levemente negativo, line-height 1.02–1.08. **Sem caixa alta.**
- **Texto:** 16/24 mínimo em listas, descrições e horários; 13px só para label de grupo.
- **Sem Space Mono, sem Anton, sem Inter.**
- **Sem headline bicolor** (branco + azul). A headline é uma frase inteira na tinta.
- **Sem eyebrow mono em caixa alta.** Quando precisar de label, use 13px/500 na cor `--muted`.
- **Escala:** seguir `system.css`/`layout-v4.md` da skill; não inventar tamanhos soltos.

---

## 6. Estrutura — 5 seções, 6 telas, 9 fotos + vídeo

> Página compacta: hero, visita, oferta (duas ofertas na mesma seção), a casa, fechamento (Beer Festival + booking/footer). O plano Place da skill pede 4–5 telas; a sexta vem do festival. Se a medição/gate exigir 6, o festival encolhe para faixa dentro do fechamento.

| # | Seção / id | Ideia | Foto | Telas | Ação |
|---|---|---|---|---|---|
| 1 | **Herói** `#inicio` | Barbearia old school em Barretos; o Daniel na frente | Retrato `image (4)` 4:5 | 1 | Agendar corte |
| 2 | **Visita** `#visit` | Endereço, horário, telefone e como chegar | `image (5)` 4:3 | 1 | Como chegar |
| 3 | **Oferta** `#corte` | O corte + drinks/cerveja, com preços | 4 detalhes 1:1 (`image (1)`, `image (3)`, `image (2)`, `frigobar`) | 1 | Agendar / Chamar |
| 4 | **A casa** `#casa` | Bilhar, fliperama, varanda, charuto, vinil | Trio: `bilhar` 4:5, `externo (1)` 1:1, `cardapio (6)` 4:3 | 1 | Bora jogar uma |
| 5 | **Fechamento** `#beer-festival` | Beer Festival (faixa escura) + booking/footer | Vídeo 9:16 + logo | 2 | Agendar corte |

### 6.1 Herói
- H1: **“Barbearia old school em Barretos”** (33 caracteres; nomeia categoria + lugar).
- Sub: “Corte, barba, cerveja gelada, bilhar e fliperama. Agende pelo WhatsApp.” (73).
- Fato: “Navalha, vinil e cerveja no mesmo endereço.”
- Botão: **“Agendar corte”** (WhatsApp).
- Split 6/6, texto à esquerda, retrato à direita. No mobile: texto primeiro, foto depois; o botão cabe na primeira tela.
- Entrada do herói uma vez (`data-enter`), sem loop.

### 6.2 Visita (tela 2, sempre)
- Momento de tipo `address`: **“Av 13, nº 626”** em duas linhas com **“Barretos — SP”**, no tamanho de display, linkado ao Google Maps.
- Painel em `--g-alt`: endereço completo, telefone `tel:`, horário (placeholder), CEP. Botão secundário **“Como chegar”**. Link de texto “Chamar no WhatsApp”.
- Foto 4:3 à direita: Daniel cortando com a parede de placas ao fundo.
- **Sem linha “aberto agora”**, porque o horário é assumido (`data-assumed`).
- Endereço, horário e como chegar nunca só no rodapé.

### 6.3 Oferta (1 tela)
- Head row: H2 **“O corte”** + linha “Corte, barba e acabamento na navalha.” + link “Agendar corte”.
- Três grupos de três linhas (mesma altura, preços visíveis):
  - **Corte:** Corte masculino · Barba · Corte + barba.
  - **Drinks da casa** `#drinks`: Black Cherry Coffee · Old School Café · Jim Beam Black Cherry.
  - **Cervejas:** Heineken · Sol · Budweiser.
- Notas em 16px (não são linhas de tabela):
  - “Também: sobrancelha R$ 15 · pigmentação R$ 30.” *(placeholder)*
  - “Spaten R$ 10 · Stella R$ 12 · artesanais R$ 12 — outras marcas na geladeira.”
  - Ingredientes dos drinks em uma linha: “Cereja, café e whisky · Rum, doce de leite e café · Jim Beam com cereja.”
- Strip de 4 detalhes 1:1 embaixo: corte (`image (1)`), tesoura (`image (3)`), drink (`image (2)`), cervejeira (`frigobar`).
- **Menu em texto**, nunca imagem/PDF como fonte primária. As imagens de cardápio saem do fluxo principal.
- Remover a duplicata Budweiser (Lager + Long neck).

### 6.4 A casa (1 tela)
- Head row: H2 **“A casa”** + linha “Vinil, Star Wars, bilhar e uma varanda para esticar a conversa.” + link “Bora jogar uma” (WhatsApp do bilhar).
- Parágrafo curto: “Daniel Freitas, 48 anos, é o barbeiro da casa. Rock, carros antigos e Star Wars dividem espaço com a navalha e a cervejeira. No segundo ambiente, a mesa de bilhar e o fliperama Arcade. Na varanda, o charuto e a conversa que não tem hora.”
- Trio de fotos: `bilhar` (4:5, crop à direita, **sem a árvore de Natal**), `externo (1)` (1:1, mesa/planta/placa), `cardapio (6)` (4:3, pôster do charuto).
- Os três têm tamanhos diferentes e topos alinhados; no mobile empilham.

### 6.5 Fechamento (2 telas)
- **Faixa escura Beer Festival** (a única seção escura):
  - H2 **“Beer Festival”** em `--paper`, azul grande como acento.
  - Vídeo 9:16 com **play/pause por clique** (sem autoplay), poster = logo transparente. Controle de som.
  - História confirmada: “O Beer Festival nasceu há cinco anos, de um encontro de amigos que virou tradição. Um dia inteiro de cerveja boa, comida e conversa longa — do primeiro brinde ao último jogo de bilhar.”
  - Link “Perguntar sobre o festival” → WhatsApp com mensagem específica.
  - Logo do Beer Festival (transparente) como marca, não como foto.
- **Booking/footer** (claro):
  - H3 “Bora marcar um horário?” + linha “Corte, barba e cerveja gelada. O resto a gente combina.” + botão **“Agendar corte”**.
  - Endereço em 32/40 linkado ao mapa, horário, telefone, Instagram, nav, linha legal.
  - Nome **“OldSchool Barbershop”** em display, no máximo 12vw, atravessando o `.wrap`.
  - “© 2026 OldSchool Barbershop · Barretos — SP” · “Desenvolvido por Natan Ferreira” · “Rock · Navalha · Cerveja”.
- Nav mobile full-screen, com fechar, Esc, foco preso e scroll travado.

---

## 7. Conteúdo

### 7.1 Fatos reais (não inventar)
- Daniel Freitas, 48 anos, barbeiro; rock, carros antigos, discos de vinil, Star Wars.
- Av 13, nº 626, entre as ruas 18 e 16, Barretos — SP, CEP 14780-270.
- WhatsApp (17) 98121-2180 · Instagram `@danielfreitasbarber13`.
- Ambiente climatizado; cervejeira com diversas marcas; mesa de bilhar; fliperama Arcade (confirmar o número “5 mil jogos”); decoração de Star Wars e vinil; varanda com mesas, plantas e charuto.
- Drinks: Black Cherry Coffee R$ 35; Old School Café R$ 32; Jim Beam Black Cherry R$ 25.
- Cervejas: Heineken R$ 10; Sol R$ 10; Budweiser R$ 8; Spaten R$ 10; Stella R$ 12; artesanais R$ 12.
- História do Beer Festival: confirmada por Daniel (usar como verdadeira).

### 7.2 Placeholder aprovado — substituir antes de entregar ao Daniel

| Serviço | Valor |
|---|---|
| Corte masculino | R$ 50 |
| Barba | R$ 40 |
| Corte + barba | R$ 80 |
| Sobrancelha | R$ 15 |
| Pigmentação | R$ 30 |

| Dia | Horário |
|---|---|
| Terça a sexta | 09:00–20:00 |
| Sábado | 08:00–18:00 |
| Domingo e segunda | Fechado |

- No código: `// PLACEHOLDER — substituir pelos valores reais do Daniel` e `data-assumed`.
- Na tela: sem rótulo “exemplo”; os valores aparecem normais.
- Sem linha “aberto agora” enquanto forem assumidos.

### 7.3 Voz
- **Como fala:** direto, caloroso, confiante, sem pose. Frases curtas. Um detalhe concreto por frase.
- **Palavras da casa:** navalha, cadeira, cerveja gelada, bilhar, fliperama, vinil, Star Wars, carro antigo, varanda, charuto.
- **Evitar:** experiência, momento, paixão, transformar, elevar, incrível, único, premium, sofisticado, “a melhor”, “sinônimo de”.
- **Botões:** verbo + objeto (“Agendar corte”, “Como chegar”, “Chamar no WhatsApp”).
- **Uma ação principal por tela.** No máximo duas ações no herói.
- **Sem legenda sob foto.** Sem texto sobre foto. Sem número/quote inventado.

### 7.4 Headlines e CTAs
- H1: “Barbearia old school em Barretos”
- H2 visita: “Visita”
- H2 oferta: “O corte”
- H2 casa: “A casa”
- H2 festival: “Beer Festival”
- H3 booking: “Bora marcar um horário?”
- CTAs: “Agendar corte” · “Como chegar” · “Chamar no WhatsApp” · “Bora jogar uma” · “Perguntar sobre o festival”.

---

## 8. Fotos

**Tratamento:** cor integral, sem filtro/duotone/P&B, cantos retos, uma grade, sem legenda, sem texto sobre a imagem. Crops consistentes; a luz natural diferente entre interior e varanda é aceita (é o lugar real).

| Slot | Arquivo | Crop | Alt |
|---|---|---|---|
| Herói | `image (4).jpeg` | 4:5 | Daniel Freitas, barbeiro da OldSchool, com tesoura e navalha diante de fundo escuro |
| Visita | `image (5).jpeg` | 4:3 | Daniel Freitas cortando um cliente na cadeira, com a parede de placas vintage ao fundo |
| Oferta 1 | `image (1).jpeg` | 1:1 | Daniel Freitas finalizando um corte com tesoura e pente |
| Oferta 2 | `image (3).jpeg` | 1:1 | Detalhe do corte com tesoura dourada e pente, sobre fundo escuro |
| Oferta 3 | `image (2).jpeg` | 1:1 | Drink da casa com café, rum e gelo, ao lado das garrafas |
| Oferta 4 | `frigobar.jpeg` | 1:1 | Cervejeira da OldSchool abastecida com Heineken, Sol, Spaten, Budweiser e Stella |
| Casa 1 | `bilhar.jpeg` | 4:5, crop à direita | Mesa de bilhar e fliperama Arcade no segundo ambiente |
| Casa 2 | `externo (1).jpeg` | 1:1 | Mesa de madeira, cadeiras e planta na área externa, com a placa da casa |
| Casa 3 | `cardapio (6).jpeg` | 4:3 | Pôster vintage da OldSchool com um homem fumando charuto |
| Festival | `beer_festival.mp4` + `beer_fest_logo_transparent.webp` | 9:16 | Vídeo do Beer Festival; toque para reproduzir |
| Logo | `oldschool_logo.jpeg` | círculo/quadrado | Logotipo da OldSchool Barbershop |
| Social | `oldschool_hero_banner.jpeg` | 1200×630 | — (`og:image`) |

**Cuidados**
- `bilhar.jpeg`: cortar a árvore de Natal no crop 4:5 à direita.
- `image (6).jpeg` (Heineken com cliente de máscara) **fica de fora**: a máscara data a foto.
- `image (7).jpeg` é duplicata de `bilhar.jpeg`; usar só uma.
- `oldschool_logo.jpeg` tem fundo cinza. **Pedir ao Daniel um PNG/SVG transparente**; fallback: recorte circular via CSS/asset. O aro cinza não pode aparecer no osso.
- Banner promocional vira `og:image`, não herói.
- Fotos novas opcionais (não bloqueiam): bilhar sem árvore, varanda no fim da tarde, detalhe do corte, cervejeira. Se vierem, substituem as mais fracas.
- **Sem legendas** em nenhuma foto. O crédito (se houver) é uma linha no rodapé; as fotos são do Daniel, então não há crédito de terceiros.

---

## 9. Movimento

- **Entrada do herói:** opacity 0→1 + translateY 12px→0, 600ms, uma vez, `prefers-reduced-motion` desliga.
- **Hover:** foto linkada dá zoom 1.03 dentro da moldura; card sobe 2px; link/nav desenha sublinhado; botão sobe 1px e pressiona 1px; seta anda 3px.
- **Um momento:** `picture-develops` na foto-líder de “A casa” (ou o que `moments.mjs pick` sortear; se for `photo-chapters`, volta para aprovação).
- **Sem:** fade no scroll, parallax, scroll-jacking, carrossel, abas temporizadas, loop de card, grain animado.
- Vídeo: sem autoplay; play/pause por clique; som opcional; pausa ao sair da tela.

---

## 10. Acessibilidade

- Contraste mínimo 4,5:1 em texto normal e 3:1 em texto grande; a paleta acima já resolve.
- Skip link primeiro no Tab, visível e fora do header fixo.
- Foco visível em todos os clicáveis; anel nunca escondido.
- Menu mobile: `aria-expanded`, `aria-controls`, label alterna, Esc fecha, foco entra/sai, scroll travado.
- Alvos de toque ≥44px.
- Um H1; H2 por seção; H3 nos sub-blocos; sem pular nível.
- Todas as imagens com alt real; decorativas com `alt=""`.
- Vídeo com controle acessível e pausa; se tiver fala, legenda ou versão muda.
- `prefers-reduced-motion`: tudo parado, nada escondido.
- Lightbox atual sai do fluxo (o arquivo fica para a refatoração final decidir).

---

## 11. O que evitar (o diagnóstico vira regra)

- Fundo preto em seções (só a faixa do Beer Festival).
- Grain, linhas diagonais, bordas deslocadas, cards numerados `01/04`, micro-labels mono em caixa alta.
- Anton/Space Mono, headline bicolor (branco + azul), caixa alta no display.
- Foto P&B/duotone/filtro; legenda sob foto; texto sobre foto.
- Menu como imagem/PDF; duas imagens de cardápio quase iguais; fato duplicado (Budweiser).
- Múltiplos estilos de botão; nav com blur/transparência; carrossel/abas/accordion.
- Fade no scroll, parallax, scroll-jacking, tilt.
- Foto de estoque, imagem de IA, depoimento/quote/número inventado.
- Copy “experiência única”, “momentos inesquecíveis”, “paixão por”, “elevar”.
- Cards de features, fact strips, timelines, logo rows, SaaS furniture.

---

## 12. Conflitos e exceções documentadas

| Conflito | Decisão |
|---|---|
| Skill regra 9: sem telefone real, número, CEP, `.example` | **Dados reais mantidos**; é negócio real. Exceção registrada aqui e no relatório do Impeccable. O gate do kit não será usado. |
| Skill: no máximo 6 telas | Alvo de 6; o festival + booking/footer ocupam o fechamento. Se a medição passar, o festival vira faixa curta. |
| Skill: nenhuma seção escura, exceto uma brand band | A faixa do Beer Festival é a única. |
| Skill: sem foto filtrada | Sem filtro; crops consistentes. |
| Skill: sem legenda | Legendas removidas. |
| Skill: menu em texto | Preços em texto; imagens de cardápio saem do fluxo principal. |
| “5 mil jogos” | Confirmar com Daniel; se não confirmar, usar “fliperama Arcade” sem número. |
| Logo com fundo cinza | Pedir transparente; fallback de recorte. |
| Serviços/horários | Placeholder aprovado e marcado; trocar antes da entrega. |

---

## 13. Componentes

| Componente | Destino |
|---|---|
| `Layout.astro` | Refatorar: metas, fontes, og/canonical, skip link |
| `Header.astro` | Refatorar: nav sólida, menu full-screen acessível |
| `Hero.astro` | Refatorar: split texto + retrato, sem banner |
| `Visit.astro` | **Novo** |
| `Services.astro` | **Novo** (oferta: corte + drinks + cervejas) |
| `Drinks.astro` | Refatorar para texto + 4 detalhes; sem cardápio como fonte |
| `House.astro` | **Novo** (trio + festival escuro) |
| `Footer.astro` | Refatorar: booking + footer-visit + nome largo |
| `About.astro` | Sai do fluxo (conteúdo absorvido em herói/casa) |
| `Gallery.astro` | Sai do fluxo (trio substitui) |
| `Experience.astro` | Sai do fluxo (conteúdo na casa) |
| `Pool.astro` | Sai do fluxo (casa) |
| `Outdoor.astro` | Sai do fluxo (casa) |
| `BeerFestival.astro` | Sai do fluxo (faixa no fechamento) |
| `Contact.astro` | Sai do fluxo (visita + footer) |
| `ImageLightbox.astro` | Sai do fluxo; arquivo fica até a refatoração final |
| `site.ts` | Atualizar: serviços/horários placeholder, cervejas sem duplicata, festival confirmado |

**Não apagar arquivos agora.** Os componentes antigos saem dos imports; a exclusão fica para a refatoração final, se você pedir.

---

## 14. Critérios de aceite

- `npm run build` passa sem erro.
- 5 seções, 6 telas, 9 fotos + vídeo; herói sozinho na primeira tela; seções de 1–2 telas.
- Um H1; hierarquia de headings correta; sem legenda; sem texto sobre foto.
- Só uma seção escura (Beer Festival); sem grain/filtro/bicolor/numerado.
- Contraste AA; foco visível; skip link; menu com Esc/foco/scroll; alvos 44px.
- Vídeo play/pause, sem autoplay, pausa fora da tela.
- Responsivo em 320, 375, 768, 1024 e 1280; sem overflow/colisão.
- Todos os links funcionam (âncoras, WhatsApp, Instagram, Maps, tel); sem 404; sem erro de console.
- Placeholder de serviços/horários marcado no código e sem rótulo visível.
- Logo sem aro cinza.
- `canonical`, `og:image`, `og:url`, `twitter:card` presentes.
- `docs/audit-report.md` gerado pelo Impeccable; correções só depois da sua escolha.
- Testes em `tests/` com Playwright; resumo final do que passou/falhou/não foi testado.

---

## 15. Próximos passos

1. **Você aprova este brief** (ou pede ajustes: tipografia, paleta, ordem, fotos).
2. Etapa 2: PonyTail implementa o brief, roda `npm run build`, revisa o diff e explica os passos.
3. Etapa 3: Impeccable audita e gera `docs/audit-report.md`; eu paro e você escolhe as correções.
4. Etapa 4: correções + Playwright + resumo.
5. Refatoração final só com a frase “executar refatoração final”.

> A skill criou `.taste-skill/` (histórico do deal). Vou adicioná-lo ao `.gitignore` na implementação para não sujar o repositório.
