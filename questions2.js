/**
 * Parte 2 — questões 11–40.
 * Distribuição típica: Lógica 10, Informática 5, Gerais 5, Fisioterapia 10.
 * Cada item pode trazer `topic` para cruzar com editais amplos (conjuntos, backup, SBLV, ética, etc.).
 */
(function () {
  var q = [
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Lógica de ordenação e enunciados verbais",
      text: "Em uma fila, Ana está à frente de Bruno; Carla está atrás de Bruno; Daniel está entre Ana e Bruno. Quem está na frente de todos?",
      options: {
        A: "Bruno",
        B: "Carla",
        C: "Ana",
        D: "Daniel",
      },
      correct: "C",
      explanation:
        "Ordem: Ana → Daniel → Bruno → Carla. Ana é a primeira.",
      whyWrong: {
        A: "Bruno fica após Daniel e Ana.",
        B: "Carla é a última.",
        D: "Daniel está entre Ana e Bruno, logo após Ana.",
      },
      miniAula:
        "Problemas de ordem linear: faça um desenho ou use letras A<B<C.",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Quantificadores e diagramas (todo / algum)",
      text: "Se todo fisioterapeuta da equipe é plantonista e alguns plantonistas não são motoristas, então:",
      options: {
        A: "todo fisioterapeuta é motorista.",
        B: "nenhum fisioterapeuta pode não ser motorista.",
        C: "pode existir fisioterapeuta que não é motorista.",
        D: "todo motorista é fisioterapeuta.",
      },
      correct: "C",
      explanation:
        "“Alguns plantonistas não são motoristas” não exclui que fisioterapeutas (subset de plantonistas) estejam entre os não motoristas; pelo menos é possível compatibilizar C com as premissas.",
      whyWrong: {
        A: "Não se deduz universal afirmativo sobre motorista.",
        B: "Negação dupla não fecha o raciocínio.",
        D: "Inversão ilegítima da relação.",
      },
      miniAula:
        "Silogismos: diagramas de Euler-Venn ajudam com “todo”, “algum”, “nenhum”.",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Conectivos e leis de De Morgan",
      text: "A negação lógica de “O paciente melhora E a dor diminui” é:",
      options: {
        A: "O paciente não melhora E a dor não diminui.",
        B: "O paciente não melhora OU a dor não diminui.",
        C: "O paciente melhora OU a dor diminui.",
        D: "O paciente não melhora E a dor diminui.",
      },
      correct: "B",
      explanation: "Negação de (A ∧ B) ≡ (¬A ∨ ¬B) — De Morgan.",
      whyWrong: {
        A: "Seria negação mais forte que a necessária.",
        C: "Não é a negação correta.",
        D: "Conjunção parcial não equivale à negação do E.",
      },
      miniAula:
        "De Morgan: ~(p∧q) = ~p∨~q; ~(p∨q) = ~p∧~q.",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Progressão aritmética (PA)",
      text: "Em uma progressão aritmética, o 1º termo é 3 e a razão é 4. O 10º termo vale:",
      options: { A: "36", B: "39", C: "40", D: "43" },
      correct: "B",
      explanation: "aₙ = a₁ + (n−1)r → 3 + 9×4 = 39.",
      whyWrong: {
        A: "Confundiu número de termos ou razão.",
        C: "Esqueceu o termo inicial.",
        D: "Erro de contagem na posição.",
      },
      miniAula:
        "PA: aₙ = a₁ + (n−1)r; soma Sₙ = n(a₁+aₙ)/2.",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Porcentagem e base de cálculo",
      text: "Um medicamento perde 20% de seu volume por evaporação. Para voltar ao volume original, sobre o que restou deve-se acrescentar aproximadamente:",
      options: { A: "20%", B: "25%", C: "30%", D: "40%" },
      correct: "B",
      explanation:
        "Se restou 80%, para chegar a 100% acrescenta-se x% sobre 80%: 0,8×(1+x)=1 → x=0,25 = 25%.",
      whyWrong: {
        A: "Erro clássico: percentual sobre bases diferentes.",
        C: "Superestima o acréscimo.",
        D: "Valor muito alto.",
      },
      miniAula:
        "Percentual: identifique sempre a base (valor de referência).",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Problemas com tabelas e capacidade finita",
      text: "Em um hospital, há 6 pacientes e 4 leitos disponíveis na enfermaria A. Se cada paciente ocupar exatamente um leito, qual o número mínimo de pacientes que deve ser alocado obrigatoriamente na enfermaria B para que todos fiquem acomodados? (Suponha que não haja outras enfermarias.)",
      options: {
        A: "0",
        B: "2",
        C: "3",
        D: "6",
      },
      correct: "B",
      explanation:
        "Com 6 pacientes e apenas 4 leitos em A, sobram 2 pacientes que precisam de leitos em B — mínimo 2.",
      whyWrong: {
        A: "Ignora a capacidade máxima de A.",
        C: "Superestima a sobra.",
        D: "Confunde total de pacientes com transferência.",
      },
      miniAula:
        "Princípio da casa dos pombos (Dirichlet): se n>k, ao menos um grupo recebe mais de um elemento; aqui, capacidade finita força realocação.",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Análise combinatória (combinação)",
      text: "Uma equipe de 4 fisioterapeutas (Ana, Bia, Carlos, Davi) deve escalar 2 para um plantão. Quantas duplas distintas podem ser formadas?",
      options: { A: "6", B: "8", C: "12", D: "24" },
      correct: "A",
      explanation:
        "Combinação C(4,2) = 4!/(2!2!) = 6. A ordem dentro da dupla não importa.",
      whyWrong: {
        B: "Não corresponde a C(4,2).",
        C: "Confunde com arranjo ou produto.",
        D: "Seria permutação de 4 elementos 2 a 2 com ordem.",
      },
      miniAula:
        "Arranjo: ordem importa. Combinação: ordem não importa. C(n,k) = n!/(k!(n−k)!).",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Conjuntos — interseção e elementos",
      text: "Sejam A = {1, 2, 3, 4} e B = {3, 4, 5, 6}, subconjuntos de ℕ para esta questão. O conjunto **A ∩ B** é:",
      options: {
        A: "{1, 2, 5, 6}",
        B: "{3, 4}",
        C: "{1, 2, 3, 4, 5, 6}",
        D: "∅",
      },
      correct: "B",
      explanation:
        "Interseção reúne elementos que pertencem a **ambos** os conjuntos: 3 e 4.",
      whyWrong: {
        A: "Mistura elementos que não estão nos dois conjuntos ao mesmo tempo.",
        C: "Seria A ∪ B (união), não interseção.",
        D: "Há elementos comuns.",
      },
      miniAula:
        "∪ = união (ou); ∩ = interseção (e); A − B = elementos de A que não estão em B. Desenhe diagramas de Venn.",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "Regra de três e proporcionalidade",
      text: "Uma máquina produz 120 ataduras em 4 horas, trabalhando 5 dias por semana. Em quantas horas ela produz 180 ataduras, mantendo a mesma taxa horária?",
      options: { A: "4 h", B: "5 h", C: "6 h", D: "7,5 h" },
      correct: "C",
      explanation:
        "Taxa: 120/4 = 30 ataduras/h. Para 180: 180/30 = 6 horas.",
      whyWrong: {
        A: "Produziria apenas 120 unidades.",
        B: "Ainda não atinge 180.",
        D: "Valor intermediário incorreto para a taxa dada.",
      },
      miniAula:
        "Regra de três: organize grandeza proporcional (produção × tempo).",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
      topic: "MDC — máximo divisor comum",
      text: "Um estoque tem **72** ataduras e **48** rolos de esparadrapo. Queremos montar o **maior número possível** de **kits idênticos**, cada kit com a **mesma quantidade** de ataduras e a **mesma quantidade** de esparadrapo, **esgotando** os dois materiais sem sobra. Quantos kits serão formados?",
      options: { A: "6", B: "12", C: "24", D: "36" },
      correct: "C",
      explanation:
        "O maior número de grupos iguais é o MDC(72, 48) = 24 (cada kit: 72÷24 = 3 ataduras e 48÷24 = 2 rolos).",
      whyWrong: {
        A: "Divisor comum, mas não o **máximo**.",
        B: "Também divide, porém não é o maior possível.",
        D: "Não é o MDC de 72 e 48.",
      },
      miniAula:
        "MDC: maior número que divide dois naturais. MMC: menor múltiplo comum — útil para ciclos e encontros.",
    },
    {
      block: "informatica",
      blockLabel: "Informática",
      topic: "Segurança da informação e continuidade",
      text: "Para evitar infecção por ransomware em um computador da secretaria, a medida mais abrangente entre as opções é:",
      options: {
        A: "desativar o antivírus para ganhar desempenho.",
        B: "manter sistema e softwares atualizados, backup offline e cautela com anexos.",
        C: "usar somente senha “123456” para facilitar o acesso da equipe.",
        D: "desligar o firewall da rede.",
      },
      correct: "B",
      explanation:
        "Atualizações corrigem falhas; backup offline permite recuperação; phishing/anexos são vetores comuns.",
      whyWrong: {
        A: "Aumenta risco.",
        C: "Senha fraca facilita invasão.",
        D: "Firewall é barreira importante.",
      },
      miniAula:
        "CIA: confidencialidade, integridade, disponibilidade; engenharia social.",
    },
    {
      block: "informatica",
      blockLabel: "Informática",
      topic: "Microsoft Excel — funções básicas",
      text: "Em planilha estilo Excel, a célula A1=10, B1=20. A fórmula =MÉDIA(A1:B1) retorna:",
      options: { A: "10", B: "15", C: "20", D: "30" },
      correct: "B",
      explanation: "Média de 10 e 20 é 15.",
      whyWrong: {
        A: "É o menor valor.",
        C: "É o maior valor.",
        D: "É a soma.",
      },
      miniAula:
        "Funções básicas: SOMA, MÉDIA, SE, PROCV — caem em provas de nível médio.",
    },
    {
      block: "informatica",
      blockLabel: "Informática",
      topic: "Sistemas de backup — tipos e estratégia",
      text: "Em política de **backup** corporativo, o **backup incremental**, em relação ao **backup completo (full)**, costuma:",
      options: {
        A: "copiar sempre 100% dos dados do servidor, ignorando o que mudou.",
        B: "registrar apenas o que **mudou** desde o último backup de referência (full ou incremental anterior), reduzindo tempo e espaço.",
        C: "substituir a necessidade de qualquer backup completo.",
        D: "apagar automaticamente os arquivos originais após a cópia.",
      },
      correct: "B",
      explanation:
        "Incremental grava alterações desde a referência; full copia tudo. Na prática combina-se full + incrementais/diferenciais e testes de restauração.",
      whyWrong: {
        A: "Descreve política full, não incremental.",
        C: "Na vida real ainda se exige full periódico para base confiável.",
        D: "Backup não deve ser sinônimo de exclusão dos originais.",
      },
      miniAula:
        "Full, incremental, diferencial; mídias (fita, disco, nuvem); plano de contingência e RTO/RPO — temas típicos de edital.",
    },
    {
      block: "informatica",
      blockLabel: "Informática",
      topic: "Internet — protocolos e navegação segura",
      text: "O protocolo HTTPS difere do HTTP principalmente por:",
      options: {
        A: "ser mais lento e sem criptografia.",
        B: "adicionar camada de criptografia (TLS/SSL) na comunicação.",
        C: "funcionar apenas offline.",
        D: "substituir endereços IP.",
      },
      correct: "B",
      explanation:
        "HTTPS = HTTP sobre TLS/SSL, protegendo dados em trânsito.",
      whyWrong: {
        A: "HTTPS usa criptografia.",
        C: "É protocolo de rede na web.",
        D: "DNS resolve nomes; não é a função do HTTPS.",
      },
      miniAula:
        "Segurança: certificado digital, cadeado no navegador, phishing.",
    },
    {
      block: "informatica",
      blockLabel: "Informática",
      topic: "Ameaças, ataques e engenharia social",
      text: "“Phishing” é:",
      options: {
        A: "backup em nuvem.",
        B: "técnica de engano para obter dados sensíveis fingindo ser entidade confiável.",
        C: "antivírus gratuito.",
        D: "compactação de arquivos.",
      },
      correct: "B",
      explanation:
        "Phishing usa e-mails/sites falsos para capturar senhas e dados.",
      whyWrong: {
        A: "Backup não é phishing.",
        C: "Antivírus é proteção.",
        D: "Compactação é zip/rar etc.",
      },
      miniAula:
        "Compare com spear phishing, smishing, vishing.",
    },
    {
      block: "gerais",
      blockLabel: "Conhecimentos gerais",
      topic: "SUS e níveis de prevenção (saúde pública)",
      text: "No Brasil, a vacinação contra sarampo no calendário infantil do SUS exemplifica principalmente qual nível de prevenção?",
      options: {
        A: "primária.",
        B: "secundária.",
        C: "terciária.",
        D: "quaternária.",
      },
      correct: "A",
      explanation:
        "Imunização atua antes da doença, evitando sua ocorrência — prevenção primária.",
      whyWrong: {
        B: "Secundária é rastreamento/diagnóstico precoce.",
        C: "Terciária reduz sequelas após doença instalada.",
        D: "Quaternária refere-se a evitar intervenções desnecessárias — não é o caso.",
      },
      miniAula:
        "Leavell & Clark: primária (imunização, saneamento), secundária (rastreio), terciária (reabilitação).",
    },
    {
      block: "gerais",
      blockLabel: "Conhecimentos gerais",
      topic: "Constituição Federal — organização do Estado",
      text: "A separação dos Poderes Executivo, Legislativo e Judiciário, no plano federal, está prevista na Constituição Federal de 1988 em:",
      options: {
        A: "art. 1º, único.",
        B: "art. 2º.",
        C: "art. 5º.",
        D: "art. 37.",
      },
      correct: "B",
      explanation: "CF/88, art. 2º: Poderes Executivo, Legislativo e Judiciário.",
      whyWrong: {
        A: "Art. 1º trata dos fundamentos da República.",
        C: "Art. 5º — direitos e garantias fundamentais.",
        D: "Art. 37 — princípios da administração pública.",
      },
      miniAula:
        "Estrutura da CF: Título I — disposições fundamentais; art. 2º é clássico de prova.",
    },
    {
      block: "gerais",
      blockLabel: "Conhecimentos gerais",
      topic: "Redes sociais, mídia e leitura crítica",
      text: "No contexto de **campanhas de saúde** e **informação pública**, sobre **redes sociais** é mais adequado afirmar que:",
      options: {
        A: "conteúdos virais são, por definição, equivalentes a evidência científica consolidada.",
        B: "velocidade de propagação e **algoritmos de recomendação** podem ampliar **desinformação**, exigindo checagem de fontes oficiais.",
        C: "órgãos públicos não devem utilizá-las para divulgação de serviços.",
        D: "o anonimato garante, por si só, credibilidade técnica.",
      },
      correct: "B",
      explanation:
        "Redes potencializam alcance, mas também risco de boatos; políticas públicas costumam combinar canais digitais com fontes verificáveis.",
      whyWrong: {
        A: "Viralização não valida método científico.",
        C: "Muitas secretarias usam redes com critérios de comunicação.",
        D: "Anonimato não confere autoridade técnica.",
      },
      miniAula:
        "Edital costuma citar redes: vantagens (alcance, participação) e riscos (privacidade, fake news, dependência de plataforma).",
    },
    {
      block: "gerais",
      blockLabel: "Conhecimentos gerais",
      topic: "Atualidades — meio ambiente e ciência",
      text: "O aquecimento global, no consenso científico majoritário, associa-se principalmente ao aumento de gases-estufa na atmosfera, destacando-se:",
      options: {
        A: "oxigênio (O₂).",
        B: "nitrogênio (N₂).",
        C: "dióxido de carbono (CO₂).",
        D: "hélio (He).",
      },
      correct: "C",
      explanation:
        "CO₂ (e também CH₄, N₂O etc.) retém calor; é o foco das discussões de mitigação.",
      whyWrong: {
        A: "O₂ não é gas estufa relevante nesse papel.",
        B: "N₂ tem baixo efeito estufa.",
        D: "Hélio não participa desse mecanismo climático.",
      },
      miniAula:
        "Efeito estufa natural vs. antropogênico; Acordo de Paris — visão geral.",
    },
    {
      block: "gerais",
      blockLabel: "Conhecimentos gerais",
      topic: "Cidadania e direitos humanos",
      text: "A Convenção da ONU sobre os Direitos das Pessoas com Deficiência, incorporada ao ordenamento brasileiro, reforça o modelo:",
      options: {
        A: "médico-assistencial exclusivo.",
        B: "caritativo-beneficente como eixo.",
        C: "social dos direitos humanos com enfoque na acessibilidade e participação.",
        D: "de segregação institucional como regra.",
      },
      correct: "C",
      explanation:
        "A CDPD adota paradigma social da deficiência e direitos humanos.",
      whyWrong: {
        A: "Supera o modelo puramente médico.",
        B: "Não reduz a caridade.",
        D: "Combate segregação; preconiza inclusão.",
      },
      miniAula:
        "Modelo social vs. médico; barreiras atitudinais, arquitetônicas e comunicacionais.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Neurologia + prevenção de lesões (pele / pressão)",
      text: "(Cenário típico de UBS / Atenção Primária municipal.) Paciente pós-AVC com hemiparesia à direita e déficit de sensibilidade superficial homolateral. Na conduta fisioterapêutica, priorizam-se inspeção de pele e educação para prevenção de:",
      options: {
        A: "tendinite do manguito rotador assintomática sem alteração de sensibilidade.",
        B: "úlcera de pressão por combinação de imobilidade e hipoestesia.",
        C: "epicondilite lateral bilateral.",
        D: "hérnia discal cervical sem fatores mecânicos.",
      },
      correct: "B",
      explanation:
        "Imobilidade + alteração sensitiva aumentam risco de lesão por pressão; prevenção e inspeção são pilares.",
      whyWrong: {
        A: "Não é o foco imediato do risco combinado descrito.",
        C: "Não decorre diretamente do quadro neurológico apresentado.",
        D: "Cenário pouco relacionado ao caso.",
      },
      miniAula:
        "AVC: paresia, sensibilidade, trofismo, alinhamento — risco de LPP e cuidados com posicionamento.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Semiologia e avaliação traumato-ortopédica",
      text: "Em LBA com irradiação em topografia de nervo ciático baixo (S1), um teste clínico frequentemente citado é:",
      options: {
        A: "Phalen.",
        B: "Lasègue (elevação passiva da perna estendida).",
        C: "Apprehension de ombro.",
        D: "McMurray.",
      },
      correct: "B",
      explanation:
        "Lasègue/SLR tensiona estruturas nervosas posteriores e é usado na investigação de radiculopatia/ciática.",
      whyWrong: {
        A: "Phalen — túnel do carpo.",
        C: "Ombro instável.",
        D: "Menisco joelho.",
      },
      miniAula:
        "Diferencie testes de tensão neural (SLR, slump) de provas articulares.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Fisioterapia respiratória / reabilitação pulmonar",
      text: "Idoso com DPOC (enfisema predominante), dispneia aos esforços leves. Parâmetro central para prescrição de treino aeróbio em estável é:",
      options: {
        A: "apenas frequência cardíaca máxima teórica sem monitorar dispneia.",
        B: "intensidade guiada por limiares de dispneia e/ou dessaturação conforme avaliação.",
        C: "repouso absoluto indefinido.",
        D: "somente treino de alta intensidade desde o primeiro dia.",
      },
      correct: "B",
      explanation:
        "Diretrizes enfatizam treino supervisionado com ajuste por dispneia (escalas), SpO₂ quando indicado e progressão gradual.",
      whyWrong: {
        A: "Ignora sintoma limitante e risco.",
        C: "Descondicionamento — não é conduta para estável com indicação de reabilitação.",
        D: "Alta intensidade sem preparo é arriscada.",
      },
      miniAula:
        "Pulmonary rehab: endurance, força de MMSS, educação, oxigenoterapia quando necessário.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Código de ética e deontologia (COFFITO)",
      text: "Quanto ao **exercício profissional** do fisioterapeuta, assinale a alternativa que descreve conduta **vedada** ou **incompatível** com princípios éticos habituais:",
      options: {
        A: "Preservar sigilo sobre dados clínicos obtidos em razão do exercício profissional.",
        B: "Realizar procedimentos para os quais **não possui habilitação legal/técnica** adequada, sem supervisão ou competência reconhecida, apenas porque o paciente pediu.",
        C: "Manter atualização científica e técnica compatível com a evolução da profissão.",
        D: "Respeitar a autonomia e a dignidade do paciente no planejamento da conduta.",
      },
      correct: "B",
      explanation:
        "A profissão exige atuar dentro das competências legais e técnicas; atender pedido do paciente não autoriza extrapolar o que é permitido ao profissional.",
      whyWrong: {
        A: "Sigilo é dever ético.",
        C: "Atualização é dever típico de código de ética.",
        D: "Autonomia e dignidade são eixos bioéticos centrais.",
      },
      miniAula:
        "Revise o Código de Ética do Fisioterapeuta: propaganda, equipe multiprofissional, sigilo, pesquisa, limites de atuação.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Traumato-ortopedia — marcha e progressão de carga",
      text: "Paciente com fratura de tíbia em consolidação, liberado para carga parcial. Prioridade para marcha segura inclui:",
      options: {
        A: "eliminar totalmente o uso de auxílio mesmo com dor.",
        B: "progressão de carga, simetria de passos e controle de edema/dor conforme protocolo médico.",
        C: "corrida em declive no primeiro dia.",
        D: "imobilização completa por mais um ano sem reavaliação.",
      },
      correct: "B",
      explanation:
        "Reabilitação ortopédica: progressão gradual, critérios de dor/edema, alinhamento e força.",
      whyWrong: {
        A: "Ignora sinais de tolerância.",
        C: "Risco elevado precocemente.",
        D: "Exagero sem critério clínico.",
      },
      miniAula:
        "Fases de cicatrização óssea e transição carga parcial → total.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Neurologia — doença neuromuscular e disfagia",
      text: "Em ELA com fraqueza bulbar progressiva, equipe multiprofissional deve atentar prioritariamente para risco de:",
      options: {
        A: "hipertrofia muscular generalizada.",
        B: "aspiração e desnutrição por disfagia.",
        C: "luxação de patela traumática aguda.",
        D: "apneia da prematuridade.",
      },
      correct: "B",
      explanation:
        "Comprometimento bulbar predispõe disfagia, desidratação, aspiração — vigilância e SLP são centrais.",
      whyWrong: {
        A: "ELA causa atrofia, não hipertrofia.",
        C: "Não é o foco típico do bulbar.",
        D: "Contexto neonatal irrelevante.",
      },
      miniAula:
        "Doenças neuromusculares: ventilação não invasiva, comunicação, nutrição, cuidados paliativos.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Saúde da mulher — exercício na gestação",
      text: "Gestante sem contraindicação médica, segundo diretrizes gerais de atividade física na gravidez, o exercício aeróbio moderado:",
      options: {
        A: "é sempre proibido.",
        B: "pode ser estimulado com orientação e ajustes individuais.",
        C: "só é permitido após o parto, nunca na gestação.",
        D: "deve ser apenas de alta intensidade intermitente.",
      },
      correct: "B",
      explanation:
        "Na ausência de contraindicações, atividade moderada é benéfica; personalizar e monitorar sinais de alerta.",
      whyWrong: {
        A: "Não reflete consenso atual com baixo risco.",
        C: "Falso absoluto.",
        D: "Alta intensidade não é regra na gestação típica.",
      },
      miniAula:
        "Contraindicações absolutas relativas (ex.: sangramento, placenta prévia com sangramento, etc.) — revisar protocolo obstétrico.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Pediatria — paralisia cerebral e marcha",
      text: "Criança com PCI (paralisia cerebral infantil) espástica diparesia. Objetivo comum de intervenção na marcha inclui:",
      options: {
        A: "aumentar espasticidade com imobilização prolongada.",
        B: "melhora do controle postural, alongamentos seletivos e fortalecimento funcional.",
        C: "evitar qualquer posição ortostática.",
        D: "proibir uso de órteses sem avaliação.",
      },
      correct: "B",
      explanation:
        "Manejo da espasticidade, alinhamento, força e treino funcional são eixos da literatura clínica.",
      whyWrong: {
        A: "Imobilização prolongada agrava contraturas.",
        C: "Deambulação/ortostatismo podem ser trabalhados com critério.",
        D: "Órteses podem ser ferramentas — decisão interprofissional.",
      },
      miniAula:
        "GMFCS, objetivos familiares, Bobath/conceitos atuais, botox + PT quando indicado.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Suporte básico de vida (SBLV / BLS)",
      text: "Em **adulto** em ambiente **seguro**, **inconsciente** e **sem respiração normal** (ausente ou apenas gasps agônicos), a sequência inicial de **Suporte Básico de Vida** mais alinhada ao treinamento usual para leigos e profissionais de saúde é:",
      options: {
        A: "administrar líquidos por via oral após abrir vias aéreas.",
        B: "acionar ajuda (ex.: SAMU) e iniciar **compressões torácicas** de alta qualidade; ventilações de resgate conforme capacitação e diretriz vigente.",
        C: "aguardar recuperação espontânea sem acionar serviço de emergência.",
        D: "imobilizar em prancha rígida antes de qualquer avaliação de consciência ou respiração.",
      },
      correct: "B",
      explanation:
        "Prioriza circulação e oxigenação cerebral: RCP precoce com compressões; integração com DEA quando disponível segue protocolos atualizados.",
      whyWrong: {
        A: "Risco de aspiração; não substitui RCP em PCR.",
        C: "Atraso mortal; acionar ajuda é prioritário.",
        D: "Imobilização não é o primeiro passo na avaliação de consciência/respiração em BLS.",
      },
      miniAula:
        "Cadeia de sobrevivência: reconhecer PCR, acionar ajuda, RCP, DEA, suporte avançado. Revise algoritmo adulto da sua diretriz (AHA/ERC/BR).",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      topic: "Pé diabético — prevenção e educação",
      text: "Na **prevenção de úlcera plantar** em pessoa com **diabetes mellitus**, a conduta mais alinhada às recomendações habituais de atenção ao pé inclui:",
      options: {
        A: "incentivar caminhada descalça em casa para “fortalecer” a sensibilidade.",
        B: "**inspeção diária** da pele, calçado adequado, higiene e **controle glicêmico** integrado à equipe de saúde.",
        C: "aplicação rotineira de calor local intenso para melhorar circulação.",
        D: "evitar qualquer mobilidade para não gerar calos.",
      },
      correct: "B",
      explanation:
        "Programas de cuidado ao pé diabético enfatizam autoexame, calçado, podologia quando indicada e controle metabólico.",
      whyWrong: {
        A: "Descalço aumenta risco de trauma e queimaduras térmicas.",
        C: "Calor pode causar lesão em neuropatia.",
        D: "Imobilidade excessiva não é estratégia de prevenção.",
      },
      miniAula:
        "Risco de úlcera: neuropatia, deformidade, vasculopatia, histórico de úlcera/amputação — use protocolo local da APS e encaminhe quando necessário.",
    },
  ];
  window.PROVA_QUESTIONS = (window.PROVA_QUESTIONS || []).concat(q);
})();
