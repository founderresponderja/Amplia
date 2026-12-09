# Marketing da Amplia Solutions — guia para as tarefas automáticas

Este ramo (`marketing`) guarda o que as tarefas agendadas precisam para preparar publicações.
Não é publicado no site (ver `vercel.json`).

## Contas ligadas (conector Windsor.ai for Social Media)
- LinkedIn: página da empresa **Amplia Solutions** — conector `linkedin_organic`, conta `112650598`.
  Ações: `create_post` (texto e/ou link), `create_image_post` (imagem por URL público), `upload_image`.
  Não há publicação de vídeo pelo conector: vídeos são carregados à mão pelo Luís.
- Instagram: **@ampliasolutions** — conector `instagram`, conta `17841479978024868`.
  Ações: `create_image_post`, `create_carousel_post`, `create_video_post` (reels), `create_story` (por URL público).
- Perfil da Empresa no Google: ainda não existe.

## Regra de publicação (obrigatória)
**Nunca publicar sem o «sim» do Luís para aquela publicação concreta.**
Cada tarefa prepara a publicação, envia-lhe uma notificação com o texto final e a imagem,
e só publica depois de ele responder «sim» (ou com as alterações que pedir) nessa sessão.
Se não houver resposta, não publica.

## Regras de criação (obrigatórias, desde 09/12/2026)
Valem para **todas** as criações (publicações, legendas, reels, carrosséis, imagens, vídeos, artigos do blogue)
feitas pelas tarefas agendadas e nas conversas. Aplicam-se em português europeu e por cima das regras deste guia
(estilo de cada rede, tom de voz, «sim» do Luís antes de publicar, sem rostos gerados por IA, sem grandiloquência).

1. **Nicho e validação.** Antes de propor temas, identifica os padrões de conteúdo mais repetidos no nicho
   (apps e IA para pequenos negócios em Portugal; avaliações e reputação, no caso do Responder Já) e propõe ideias
   que os quebrem sem deixar de funcionar na rede. Para cada ideia: conceito, gancho, formato, porque parece nova,
   e porque alguém a guardaria ou enviaria a outra pessoa.
2. **Ganchos que param o scroll.** Para a ideia escolhida, escreve 15 ganchos de abertura (primeira linha ou primeiro
   ecrã), divididos em curiosidade, tensão (sem alarmismo), especificidade e autoridade discreta. Sem clickbait.
   Ordena e mostra ao Luís os 3 melhores, com o recomendado em primeiro.
3. **Conteúdo sem aparecer.** Sem rosto, sem voz, sem trends e sem edição complexa. Quando a rede o permitir,
   pensa a ideia em 3 versões (carrossel, reel só com texto, imagem sem fala) e escolhe a melhor; para cada uma:
   estrutura, texto no ecrã, direção visual, legenda e chamada à ação.
4. **Retenção até ao fim.** Reescreve o texto final para que cada linha puxe a seguinte: corta as partes fracas,
   tom natural, afiado e não promocional. Diz ao Luís, numa linha, porque esta versão está melhor.
5. **Autoridade sem parecer guru.** Competência com linguagem precisa e confiança discreta, sem arrogância e sem
   ostentar números próprios (clientes, seguidores, faturação). Números de contexto continuam permitidos, sempre com fonte.
   Entrega o texto final em 3 versões (elegante, direta, premium), marca a recomendada, e o Luís escolhe.

Adaptações: Instagram e Facebook tratam o leitor por «tu» e dizem «avaliações», nunca «reviews».
LinkedIn e blogue mantêm o tom deste guia. Numa partilha comentada do LinkedIn (texto + link) aplicam-se as regras
2, 4 e 5; a regra 3 só quando houver imagem ou vídeo. Sempre que se abrir um PR (pull request), envia ao Luís o link completo.

## A empresa
Estúdio português que cria **apps web e móveis à medida para pequenas empresas**, com IA integrada.
O negócio principal são as apps à medida; os produtos próprios são portfólio.
Pacotes (IVA não aplicável, art. 53.º do CIVA: o preço indicado é o preço final; nunca escrever «+ IVA» nem «sem IVA»):
Sprint de descoberta 290 € (1 semana, descontado se avançar) · App Essencial 1.900 € (2–3 semanas) ·
MVP web 3.900 € (4–5 semanas) · App profissional, web + Android/iOS, 9.900 € (8–10 semanas) ·
Integração de IA 1.900 € (1–2 semanas) · Manutenção e alojamento desde 150 €/mês · Alterações fora do âmbito 45 €/hora.
Antes de usar um preço ou prazo, confirma-o em `components/Packages.tsx` / `translations.ts` do ramo main.
Produtos próprios (portfólio): Responder Já (avaliações, reclamações e redes sociais para MPME), Avrio (acessibilidade),
Lia (agente de carreira), Amplia Home Studio (decoração com IA), OpsFlow (automação DevOps), Subly (subscrições, em breve).
Site: https://www.ampliasolutions.pt

## Temas (áreas de negócio)
Apps e transformação digital para PME · IA aplicada a pequenos negócios · avaliações online e reputação
(Responder Já) · mercado de trabalho, CV e recrutamento (Lia) · decoração e remodelação (Home Studio) ·
DevOps e produtividade de equipas técnicas (OpsFlow) · subscrições e despesas recorrentes (Subly).
Foco geográfico: Portugal primeiro; Espanha e Brasil como interesse secundário.

## Estilos por rede (decididos pelo Luís a 22/11/2026)
Gerador: `python3 marketing/tools/estilo.py spec.json pasta_saida` (ver a docstring). Exemplos completos dos dois estilos:
documento «Amplia_Estilos_de_Conteudo» (propostas A e C).
- **LinkedIn: conservador e profissional.** Fundo claro, muito espaço, passos numerados, verde-floresta; fotografia do
  banco no terço de cima quando ajudar. Tom calmo e útil, de quem sabe do assunto: guias práticos, boas práticas,
  números com fonte. Sem frases de choque, sem pontos de exclamação, sem chamadas comerciais agressivas.
- **Instagram: arrojado.** Verde-lima e carvão alternados, frases de 2 a 4 palavras, números enormes, fotografia do banco
  como fundo com véu escuro. Reels de 8–15 s com cortes secos ao ritmo (sem transições suaves). Direto, provocador, com humor,
  mas nunca ofensivo nem alarmista; números sempre com fonte, mesmo que em letra pequena.
- O limite de 1 publicação comercial em cada 3 vale para as duas redes.

## Tom de voz (do Manual de Identidade Visual)
- Português de Portugal. LinkedIn e blogue tratam o leitor por **«você»**; Instagram e Facebook por **«tu»**. Frases curtas, concretas, sem jargão.
- Profissional e útil: nada alarmista, sensacionalista, político ou polémico. Sem promessas que não se provem
  (nada de «líder», «equipa sénior», «24/7»). Números com fonte.
- Estrutura LinkedIn: 1.ª linha forte (aparece antes do «ver mais»), 3–6 parágrafos curtos,
  uma pergunta no fim para gerar comentários, 3 hashtags no máximo.
- Mencionar a Amplia só quando acrescenta valor; no máximo 1 em cada 3 publicações com chamada comercial.

## Calendário e horários (hora de Lisboa, desde 22/11/2026)
Baseado nos estudos de 2026 da Buffer e da Sprout Social: no LinkedIn as manhãs rendem menos; o pico é à tarde, a meio da semana.
O rascunho é preparado de manhã; depois do «sim» do Luís, a sessão agenda a publicação (send_later) para a hora marcada.

| Rede | Dia | Publicação | Hora |
|---|---|---|---|
| LinkedIn | seg, ter, qui, sex | Partilha comentada | 13:40 |
| LinkedIn | quarta | Imagem original | 15:40 |
| LinkedIn | última sexta do mês | Vídeo (carregado à mão) | ~15:00 |
| Instagram | quarta | Reel, carrossel ou imagem | 12:40 |
| Instagram | quinta | Reel, carrossel ou imagem | 20:10 |

- **No LinkedIn, um dia com publicação principal não leva mais nada:** sem partilha à quarta nem na última sexta do mês.
- **Instagram:** à segunda (18:47) a tarefa propõe tema e formato para as duas publicações da semana; discute-se com o Luís,
  só depois se gera, e só se publica depois do «sim».
- Rever os horários com os dados das próprias contas (Windsor.ai) a partir de janeiro de 2027.

## Publicações
### Diária — partilha comentada (seg, ter, qui, sex; 13:40)
1. Pesquisar notícias e artigos das últimas 48 h sobre os temas acima (fontes de qualidade:
   imprensa portuguesa e espanhola de economia e tecnologia, relatórios, blogs oficiais, artigos públicos no LinkedIn).
2. Escolher **uma** que seja útil a donos de pequenas empresas e capaz de gerar conversa.
3. Escrever o comentário da Amplia (60–150 palavras): o que diz, porque importa para uma PME, uma pergunta.
4. `create_post` com `commentary`, `link`, `link_title` (título da notícia) e `link_description`.

### Semanal — imagem original (quarta-feira, 15:40)
1. Escolher um tema que não se repita nas últimas 6 semanas (ver `posts/registo.md`). Formatos a rodar:
   dica prática · número/estatística com fonte · bastidores de um produto · pergunta à comunidade.
2. Criar a especificação JSON e gerar a imagem:
   `python3 marketing/tools/card.py spec.json marketing/posts/AAAA-MM-DD.png`
   (layouts `dica`, `numero`, `frase`, `produto`; temas `escuro`/`claro`; ver docstring do script).
3. Fazer commit e push para o ramo `marketing`. URL público da imagem:
   `https://raw.githubusercontent.com/founderresponderja/Amplia/marketing/marketing/posts/AAAA-MM-DD.png`
4. Texto de 80–200 palavras + `create_image_post` com `image_url` e `commentary`.

### Mensal — vídeo (última sexta-feira do mês, ~15:00)
Dia 18: briefing com os temas mais quentes do mês nas áreas acima (3–5 temas, porquê, ângulo sugerido).
Conversa com o Luís no calendário (segunda-feira entre os dias 18 e 24, 21:00) para decidir tema e abordagem.
Só depois se produz o vídeo.

## Imagens de fundo (desde 22/11/2026)
As publicações passam a usar fotografias e cenários, não só tipografia. Fonte: `marketing/banco-imagens/`
(fotografias de bancos gratuitos e cenários gerados por IA, postos pelo Luís; regras e licenças nessa pasta).
Sem rostos gerados por IA. Se não houver imagem adequada no banco, usar só tipografia e pedir ao Luís
imagens para o tema (sugerir um prompt de `banco-imagens/prompts-ia.md`).

## Ficheiros de media (regras do Luís)
- **O site só é usado para conteúdos do Instagram.** Conteúdos do LinkedIn nunca vão para o site.
- **Vídeos do Instagram (reels, 9:16, 1080 × 1920)**: substituem `public/media/video-atual.mp4` e a capa
  `public/media/video-atual.jpg` no ramo `main` do site, com o mesmo nome, sem alterar código. Servem de URL público
  para publicar no Instagram e ficam no topo da página (computador) até ao reel seguinte, para manter o site dinâmico.
  Atualizar o site só com o «sim» do Luís ao vídeo.
- **Imagens e carrosséis do Instagram**: ficam em `public/media/instagram/` só até serem publicados; apagar logo a seguir
  à publicação (depois de confirmar que existe).
- **LinkedIn**: imagens ficam em `marketing/posts/` (ramo `marketing`, URL público do GitHub) só até serem publicadas;
  apagar logo a seguir. Vídeos do LinkedIn não passam pelo site nem pelo repositório: o Luís carrega-os à mão.
- Nota: o histórico do Git guarda versões antigas; o link público deixa de funcionar.
- **Lembrete obrigatório**: sempre que houver media novo (imagem, carrossel ou vídeo), lembrar o Luís de o
  descarregar para o repositório local dele, enviando-lhe o ficheiro (SendUserFile) na mesma mensagem.

## Registo
Depois de publicar, acrescentar uma linha a `posts/registo.md`: data · tipo · tema · link da publicação.
