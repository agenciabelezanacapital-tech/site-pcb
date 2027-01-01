# Pautas do blog PCB — fila de publicação

Fontes: termos de busca reais que acionaram os anúncios da campanha de Google Ads
do escritório, e a lista de dúvidas frequentes levantada com os sócios no onboarding.

Ritmo: **um artigo por dia**, na ordem abaixo. Ao publicar, mover a linha para
"Publicados" no fim deste arquivo.

> **Quando a fila ficar com menos de 10 linhas**, antes de publicar o artigo do dia,
> acrescente 10 pautas novas no fim da tabela. Tire-as dos termos de busca recentes
> da campanha (`get_search_terms` da conta 5436546086) e das perguntas que aparecem
> no "Também se perguntam" do Google para os temas do escritório. Nunca repetir tema
> já publicado: cada pauta precisa responder uma pergunta diferente.

## Fila

| # | Título | Palavra-chave alvo | Área |
|---|---|---|---|
| 77 | Imóvel sem escritura no inventário: como regularizar a herança | imóvel sem escritura inventário | Inventário e herança |
| 78 | Desempregado precisa continuar pagando pensão? | desempregado tem que pagar pensão | Pensão alimentícia |
| 79 | Divórcio com filhos menores pode ser feito em cartório? | divórcio em cartório com filhos menores | Divórcio e partilha |
| 80 | Partilha de bens depois do divórcio: é possível dividir mais tarde? | partilha de bens após divórcio | Divórcio e partilha |
| 81 | Guarda alternada: o que é e por que é diferente da compartilhada | guarda alternada | Guarda e convivência |
| 82 | Na guarda compartilhada, quem paga a pensão? | guarda compartilhada paga pensão | Pensão alimentícia |
| 83 | Herdeiro que mora no imóvel da herança deve aluguel aos outros? | herdeiro morando no imóvel aluguel | Inventário e herança |
| 84 | Plano de parentalidade: como organizar a rotina dos filhos após a separação | plano de parentalidade | Guarda e convivência |
| 85 | Quanto tempo demora um divórcio na Justiça e o que atrasa o processo | quanto tempo demora um divórcio | Divórcio e partilha |
| 86 | Décimo terceiro, férias e rescisão entram na pensão alimentícia? | pensão alimentícia décimo terceiro | Pensão alimentícia |
| 87 | Direito real de habitação: o viúvo pode continuar morando no imóvel da família? | direito real de habitação | Inventário e herança |
| 88 | Quem recebe a pensão do filho casou de novo: o valor muda? | pensão alimentícia novo casamento da mãe | Pensão alimentícia |
| 89 | Paternidade socioafetiva: quando o padrasto passa a ser pai no registro | paternidade socioafetiva | Guarda e convivência |
| 90 | Netos podem herdar no lugar do pai falecido? Entenda o direito de representação | direito de representação herança netos | Inventário e herança |
| 91 | Separação de corpos: o que é e quando pedir antes do divórcio | separação de corpos | Divórcio e partilha |
| 92 | Abandono afetivo: o que acontece quando o pai ou a mãe não convive com o filho | abandono afetivo | Guarda e convivência |
| 93 | Deserdação e indignidade: quando um herdeiro pode perder a herança | deserdação de herdeiro | Inventário e herança |
| 94 | Advogado pode fazer o próprio divórcio? | advogado pode fazer o próprio divórcio | Divórcio e partilha |

## Regras editoriais

- 900 a 1.400 palavras, português claro, sem juridiquês desnecessário.
- Nunca prometer resultado, não citar valores de honorários, não oferecer gratuidade,
  desconto ou consulta sem custo em lugar nenhum do texto (art. 3º, I do
  Provimento 205). Também não publicar depoimento de cliente. Conformidade com o Código de Ética da OAB e com o
  Provimento 205.
- Estrutura: `<p class="chamada">` de abertura, 4 a 6 `<h2>`, listas em
  `<ul class="lista">` ou `<ol class="passos">`, 3 perguntas de FAQ.
- Citar institutos e critérios legais sem inventar números, percentuais ou prazos
  que variem por estado sem dizer que variam.
- Áreas válidas (definem o link para a home): Divórcio e partilha, Inventário e
  herança, Guarda e convivência, Pensão alimentícia.

## Como publicar

```bash
cd ~/pcbsite                     # ou clonar de novo, ver README abaixo
# 1. acrescentar o novo dicionário em tools/blog/posts.py
python3 tools/blog/build.py .    # regenera /blog, feed.xml e sitemap.xml
git add -A && git commit -m "Blog: <título>" && git push origin main
```

O build é idempotente: ele regenera todas as páginas a partir de `posts.py`.
Nunca editar o HTML dentro de `/blog` à mão.

## Publicados

- 2026-10-09 · Quais bens entram na partilha segundo o regime de bens
- 2026-10-08 · Quanto custa um divórcio no Distrito Federal
- 2026-10-07 · Divórcio em cartório: quando é possível e quanto tempo leva
- 2026-10-06 · Divórcio consensual ou litigioso: qual caminho serve para o seu caso
- 2026-10-06 · Inventário extrajudicial: as três condições que decidem se o seu caso pode ir ao cartório
- 2026-10-06 · Guarda compartilhada não é dividir o tempo meio a meio
- 2026-10-06 · Como é calculada a pensão alimentícia (e por que não existe percentual fixo)
- 2026-10-06 · Pai não paga pensão: os caminhos de cobrança e como funciona a prisão civil
- 2026-10-06 · Dissolução de união estável: prova da relação, partilha e pensão
- 2026-10-10 · Prazo para abrir inventário e o que acontece se passar
- 2026-10-11 · Quanto tempo demora um inventário em Brasília
- 2026-10-12 · Herdeiro menor de idade: por que o inventário muda de via
- 2026-10-13 · Como conseguir a guarda do filho: o que o juiz analisa
- 2026-10-14 · Guarda unilateral: requisitos e quando ela é concedida
- 2026-10-15 · Alienação parental: como identificar e o que fazer
- 2026-10-16 · Revisão de pensão alimentícia: quando pedir aumento ou redução
- 2026-10-17 · Até que idade o filho tem direito a pensão
- 2026-10-18 · Testamento e planejamento sucessório: organizar em vida o que a família herda
- 2026-10-19 · Preciso da autorização do meu cônjuge para me divorciar?
- 2026-10-20 · Divórcio judicial e extrajudicial: a diferença que muda prazo e custo
- 2026-10-21 · Divórcio com os cônjuges em cidades ou países diferentes
- 2026-10-22 · As dívidas do casal também são divididas no divórcio?
- 2026-10-23 · Dá para vender um bem antes de concluir a partilha?
- 2026-10-24 · Imóvel financiado no divórcio: quem fica com o bem e com a dívida
- 2026-10-25 · Comunhão parcial, universal e separação total: o que muda na prática
- 2026-10-27 · FGTS, previdência e participação nos lucros entram na partilha?
- 2026-10-28 · Empresa no divórcio: o que acontece com as cotas da sociedade
- 2026-10-29 · Voltar a usar o nome de solteiro depois do divórcio
- 2026-10-30 · Separação de fato: a partir de quando os bens deixam de se comunicar
- 2026-10-31 · Contrato de convivência: como blindar o patrimônio na união estável
- 2026-11-01 · Quem são os herdeiros necessários e qual a parte que não se pode tirar
- 2026-11-02 · O cônjuge herda? Como funciona a concorrência com os filhos
- 2026-11-03 · Companheiro em união estável tem direito à herança?
- 2026-11-04 · Meação e herança não são a mesma coisa
- 2026-11-05 · ITCMD no Distrito Federal: como funciona o imposto do inventário
- 2026-11-06 · Documentos necessários para abrir o inventário
- 2026-11-07 · O que acontece com as dívidas de quem faleceu
- 2026-11-08 · Como o inventário trata conta bancária, FGTS e seguro de vida
- 2026-11-09 · Inventário com um só herdeiro: como fica o procedimento
- 2026-11-10 · Doação em vida: quando ela antecipa a herança e quando não
- 2026-11-11 · Holding familiar: o que é e para quem realmente faz sentido
- 2026-11-12 · Sobrepartilha: quando aparece um bem depois do inventário encerrado
- 2026-11-13 · Posso impedir as visitas do outro genitor?
- 2026-11-14 · Mudar de cidade com o filho: o que a lei exige
- 2026-11-16 · Como regularizar a guarda quando nunca houve processo
- 2026-11-17 · Guarda do pet: como a Justiça trata os animais na separação
- 2026-11-18 · Visita dos avós: o direito de convivência da família extensa
- 2026-11-19 · Convivência de bebês e crianças pequenas: por que o calendário é diferente
- 2026-11-20 · Reconhecimento de paternidade e exame de DNA
- 2026-11-21 · Guarda compartilhada quando os pais moram longe um do outro
- 2026-11-23 · Viagem internacional com o filho: autorização e documentos
- 2026-11-24 · Quem paga as despesas extras do filho além da pensão
- 2026-11-25 · Pensão para filho maior que está na faculdade
- 2026-11-27 · Exoneração de pensão: como pedir o fim da obrigação
- 2026-11-28 · Pensão alimentícia quando quem paga é autônomo ou informal
- 2026-11-30 · Alimentos gravídicos: pensão durante a gravidez
- 2026-12-01 · Desconto em folha e bloqueio de conta na cobrança da pensão
- 2026-12-02 · Pensão entre ex-cônjuges: quando ela é devida e por quanto tempo
- 2026-12-03 · Acordo de pensão feito por fora tem valor?
- 2026-12-04 · Pensão e nascimento de outro filho: o que muda no valor
- 2026-12-05 · Prescrição da pensão atrasada: até quando dá para cobrar
- 2026-12-07 · Inventário em cartório precisa de advogado?
- 2026-12-08 · Todo divórcio precisa de advogado?
- 2026-12-09 · Procuração no inventário extrajudicial: como o herdeiro se faz representar
- 2026-12-10 · Documentos para pedir pensão alimentícia
- 2026-12-11 · Como funciona a audiência de pensão alimentícia
- 2026-12-12 · O pai pode pedir pensão para o filho?
- 2026-12-14 · Como entrar na Justiça pedindo pensão para o filho
- 2026-12-15 · Justiça gratuita em ações de família: quem tem direito e como pedir
- 2026-12-16 · Inventário judicial passo a passo: as etapas do processo
- 2026-12-17 · Como acompanhar o processo de pensão pela internet
- 2026-12-18 · Qual advogado cuida de inventário e herança
- 2026-12-19 · Que tipo de advogado cuida de pensão alimentícia
- 2026-12-21 · Procuração no divórcio em cartório: quando um dos cônjuges não pode comparecer
- 2026-12-22 · Divórcio litigioso passo a passo: o que acontece em cada fase
- 2026-12-23 · Renúncia à herança: como funciona e o que ela muda
- 2026-12-24 · Cessão de direitos hereditários: vender a parte da herança antes do fim do inventário
- 2026-12-25 · Inventariante: quem pode ser e quais são as responsabilidades
- 2026-12-28 · Abandono do lar: quem sai de casa perde direitos?
- 2026-12-29 · O filho pode escolher com quem quer morar?
- 2026-12-30 · Pensão paga pelos avós: quando a obrigação passa para a família
- 2026-12-31 · O que faz um advogado de família e quando procurar um
- 2027-01-01 · Inventário negativo: quando fazer mesmo sem bens a partilhar
