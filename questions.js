/**
 * Parte 1 — Português (questões 1–10).
 * Temas rótulados com `topic` para cruzar com editais amplos (gramática + interpretação + textualidade).
 */
window.PROVA_QUESTIONS = [
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Colocação pronominal",
    text: "Em provas de Prefeitura para Fisioterapeuta, a banca cobra com frequência a norma-padrão. Assinale a alternativa em que a **colocação pronominal** está correta.",
    options: {
      A: "Entregou-me o relatório o mais breve possível.",
      B: "Não se pode negligenciar a documentação clínica.",
      C: "Deve-se fazer-lhes o encaminhamento hoje.",
      D: "Viu-se os pacientes na fila de espera.",
    },
    correct: "B",
    explanation:
      "Com negativa (“não”), a norma culta exige próclise: “não se pode…”. C e D apresentam construções inadequadas (combinação artificial com “deve-se” + “lhes”; reflexivo/concordância em D).",
    whyWrong: {
      A: "Com “o mais breve possível” no meio, muitas bancas preferem “me entregou” (próclise por advérbio/ênfase).",
      C: "Construção fora do padrão seguro com pronome oblíquo no infinitivo impessoal.",
      D: "Uso do reflexivo e concordância inadequados ao sentido.",
    },
    miniAula:
      "Próclise: não, nunca, jamais, nem, nada, ninguém, disso, disto, aquilo, embora, que (relativo), quando, se, como, onde, ainda que, etc.",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Regência verbal e transitividade",
    text: "Texto de relatório da Secretaria Municipal de Saúde: “O profissional **realizou** o atendimento e **deu** entrada no prontuário eletrônico.” Quanto à **regência verbal**, os verbos destacados são, respectivamente:",
    options: {
      A: "transitivo direto e transitivo direto.",
      B: "transitivo direto e transitivo indireto.",
      C: "transitivo indireto e transitivo direto.",
      D: "intransitivo e intransitivo.",
    },
    correct: "B",
    explanation:
      "“Realizar” + OD. “Dar entrada” regido pela preposição em/no (TI).",
    whyWrong: {
      A: "“Dar entrada” não é TD puro no padrão culto.",
      C: "Inverte a análise.",
      D: "Ambos têm complementos verbais.",
    },
    miniAula:
      "Monte lista: proceder a, visar a, aspirar a, assistir a (presenciar), obedecer a, preferir + infinitivo.",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Pontuação (vírgula)",
    text: "Concurso público — Português. Assinale a **única** frase em que o uso da **vírgula** está de acordo com a norma culta.",
    options: {
      A: "O paciente, que tinha dor referida, foi encaminhado.",
      B: "Os profissionais, da saúde devem atualizar-se.",
      C: "Segundo o protocolo a conduta é obrigatória.",
      D: "Ela estudou fisioterapia, e ortopedia.",
    },
    correct: "A",
    explanation:
      "Oração adjetiva explicativa entre vírgulas. B isola CN do núcleo. C falta vírgula após adjunto inicial. D: sem vírgula antes do “e” entre dois termos só.",
    whyWrong: {
      B: "Não se separa “profissionais” de “da saúde” com vírgula.",
      C: "Após “Segundo o protocolo,” usa-se vírgula.",
      D: "Vírgula antes de “e” é indevida na dupla simples.",
    },
    miniAula:
      "Diferencie adjetiva restritiva (sem vírgula) e explicativa (com vírgulas).",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Estrutura do período (oração adverbial)",
    text: "Em “Caso haja intercorrência, suspende-se o exercício”, “Caso haja intercorrência” classifica-se como oração:",
    options: {
      A: "subordinada substantiva.",
      B: "subordinada adverbial condicional.",
      C: "subordinada adjetiva.",
      D: "coordenada adversativa.",
    },
    correct: "B",
    explanation: "“Caso” introduz condição (equivalente a “se”).",
    whyWrong: {
      A: "Não funciona como termo nominal.",
      C: "Não qualifica substantivo.",
      D: "Há subordinação, não coordenação adversativa.",
    },
    miniAula:
      "Adverbiais condicionais: se, caso, desde que, salvo se, a menos que.",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Concordância verbal (verbo impessoal)",
    text: "Assinale a frase com erro de concordância verbal na norma culta.",
    options: {
      A: "Fazem dois anos que ele foi operado.",
      B: "Deve haver assinatura no prontuário.",
      C: "Houveram intercorrências no plantão.",
      D: "Para mim, bastam os dados objetivos.",
    },
    correct: "C",
    explanation:
      "“Haver” no sentido de existir/ocorrer: impessoal no singular — “Houve intercorrências”.",
    whyWrong: {
      A: "“Fazem anos” é padrão aceito em concursos.",
      B: "“Deve haver” correto.",
      D: "Sujeito “os dados” com “bastam” — correto.",
    },
    miniAula:
      "Haver, fazer (tempo), fazer falta: revise impessoalidade.",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Figuras de linguagem e interpretação",
    text: "Leia: “O agendamento virou um **labirinto** burocrático.” No contexto, a palavra **labirinto** funciona principalmente como:",
    options: {
      A: "metáfora (imagem por analogia, sem conector explícito).",
      B: "metonímia (troca por contiguidade).",
      C: "hipérbole (exagero numérico mensurável).",
      D: "eufemismo (atenuação de termo desagradável).",
    },
    correct: "A",
    explanation:
      "Compara implicitamente o processo a um labirinto — analogia típica de metáfora.",
    whyWrong: {
      B: "Não há troca por contiguidade (ex.: “Brasília decidiu”).",
      C: "O exagero aqui é qualitativo, não o foco clássico de hipérbole objetiva.",
      D: "Não suaviza termo tabu ou constrangedor.",
    },
    miniAula:
      "Figuras: metáfora, metonímia, comparação, personificação, ironia — identifique o mecanismo semântico.",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Variação linguística e protocolo (3ª pessoa de tratamento)",
    text: "Com tratamento “Vossa Senhoria”, assinale a frase mais adequada ao protocolo administrativo:",
    options: {
      A: "Vossa Senhoria trouxe o exame?",
      B: "Peço a Vossa Senhoria que envie o relatório.",
      C: "Vossa Senhoria podem retornar amanhã.",
      D: "Informamos Vossa Senhoria que está convocados.",
    },
    correct: "B",
    explanation:
      "3ª pessoa de tratamento com verbo na mesma pessoa e construção típica de ofício: “peço a VS que envie”.",
    whyWrong: {
      A: "“trouxe” alinha-se à 2ª pessoa comum, não ao tratamento VS.",
      C: "“podem” não concorda com VS (singular de tratamento).",
      D: "Concordância e regência defeituosas (“informar a VS”).",
    },
    miniAula:
      "VS → ele/ela de tratamento: “Vossa Senhoria sabe”, “se VS quiser”.",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Concordância e pronomes anafóricos",
    text: "O fisioterapeuta e o médico elaboraram o fluxo, mas ninguém o divulgou. Está correto?",
    options: {
      A: "Não; deveria ser “elaborou” e “a divulgou”.",
      B: "Sim.",
      C: "Não; sujeito com “e” exige verbo no singular.",
      D: "Não; “o” deveria ser “lhe”.",
    },
    correct: "B",
    explanation:
      "Dois agentes com “e”: plural. “O” retoma “fluxo” como OD de “divulgou”.",
    whyWrong: {
      A: "Plural e pronome estão corretos.",
      C: "Regra incorreta para agentes distintos.",
      D: "OD, não OI.",
    },
    miniAula:
      "Sujeito composto: pessoas diferentes + e → plural; coletivos e “bem como” têm regras específicas.",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Crase (uso obrigatório)",
    text: "Assinale a frase em que a **crase** é **obrigatória** na norma culta.",
    options: {
      A: "Remetemo-nos a portaria publicada ontem.",
      B: "Remetemo-nos à portaria publicada ontem.",
      C: "Compareceu a tempo ao plantão sem atraso.",
      D: "Fomos a pé até a unidade básica.",
    },
    correct: "B",
    explanation:
      "“Remeter-se a” + artigo feminino “a portaria” → fusão **à** (preposição + artigo).",
    whyWrong: {
      A: "Falta a crase antes de substantivo feminino regido por “a” com artigo.",
      C: "“A tempo” e “ao plantão” não exigem crase nesses contextos usuais.",
      D: "“A pé” é locução fixa sem crase; a frase não ilustra o caso a + a da alternativa correta.",
    },
    miniAula:
      "Crase = a + a / a + as → à / às. Teste: substitua por “ao” masculino para ver se existe artigo: “à escola” (a + a).",
  },
  {
    block: "portugues",
    blockLabel: "Português",
    topic: "Oração reduzida e período composto",
    text: "“Embora cansado, o paciente caminhou.” “Embora cansado” é:",
    options: {
      A: "oração adverbial concessiva reduzida de particípio.",
      B: "oração adverbial causal reduzida de infinitivo.",
      C: "oração substantiva completiva.",
      D: "oração coordenada sindética aditiva.",
    },
    correct: "A",
    explanation:
      "“Embora” = concessão; particípio com sujeito elíptico (o paciente).",
    whyWrong: {
      B: "Não há infinitivo nem causalidade primária.",
      C: "Não completa nome de verbo.",
      D: "Não é coordenação.",
    },
    miniAula:
      "Reduzidas: particípio, gerúndio, infinitivo — sempre identifique a conjunção subordinativa implícita ou explícita.",
  },
];
