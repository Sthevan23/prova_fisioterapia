/**
 * Parte 2 — questões 11–40.
 * Distribuição típica de editais municipais / IBGP: Lógica 10, Informática 5, Gerais 5, Fisioterapia 10.
 * Temas alinhados a cobranças recorrentes em FGV e VUNESP em cargos de saúde (simulação, não cópia de provas).
 */
(function () {
  var q = [
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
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
      text: "Considere: P = “O protocolo foi atualizado”; Q = “A equipe foi treinada”. A proposição ¬(P ∧ Q) é logicamente equivalente a:",
      options: {
        A: "¬P ∧ ¬Q",
        B: "¬P ∨ ¬Q",
        C: "P ∨ Q",
        D: "P ∧ ¬Q",
      },
      correct: "B",
      explanation:
        "Leis de De Morgan: a negação da conjunção é a disjunção das negações — ¬(P∧Q) ≡ ¬P∨¬Q.",
      whyWrong: {
        A: "Equivale a ¬(P∨Q), não a ¬(P∧Q).",
        C: "Não é equivalente à negação do E.",
        D: "Forma assimétrica sem equivalência geral.",
      },
      miniAula:
        "Memorize De Morgan para provas objetivas e tabelas-verdade.",
    },
    {
      block: "logica",
      blockLabel: "Raciocínio lógico",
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
      text: "Em uma PG finita, o 1º termo é 2 e a razão é 3. O 4º termo vale:",
      options: { A: "18", B: "27", C: "54", D: "81" },
      correct: "C",
      explanation:
        "aₙ = a₁·r^(n−1). a₄ = 2·3³ = 2·27 = 54.",
      whyWrong: {
        A: "Confunde com soma ou expoente incorreto.",
        B: "Seria 3³ sem o fator inicial 2 no termo correto da PG.",
        D: "Equivale a 3⁴ ou erro de posição.",
      },
      miniAula:
        "PG: termo geral e soma da PG finita; diferencie de PA.",
    },
    {
      block: "informatica",
      blockLabel: "Informática",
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
      text: "A extensão .pdf indica, em geral, documento:",
      options: {
        A: "somente editável no Word.",
        B: "formato portátil com layout fixo, comum em editais.",
        C: "executável de sistema.",
        D: "planilha nativa.",
      },
      correct: "B",
      explanation:
        "PDF (Portable Document Format) preserva layout; editais e provas costumam usar.",
      whyWrong: {
        A: "Word usa .docx.",
        C: "Executáveis são .exe etc.",
        D: "Planilhas: .xlsx, .ods.",
      },
      miniAula:
        "Formatos: docx, xlsx, pdf, csv — diferenças de uso.",
    },
    {
      block: "informatica",
      blockLabel: "Informática",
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
      text: "Qual organismo internacional é ligado às Nações Unidas e tem papel central na coordenação de respostas a pandemias e alertas sanitários globais?",
      options: { A: "OMC", B: "FMI", C: "OMS", D: "OTAN" },
      correct: "C",
      explanation:
        "Organização Mundial da Saúde (OMS) é agência da ONU para saúde.",
      whyWrong: {
        A: "OMC — comércio.",
        B: "FMI — finanças.",
        D: "OTAN — aliança militar.",
      },
      miniAula:
        "Sistema ONU: OMS, UNICEF, UNESCO — saiba distinguir missões.",
    },
    {
      block: "gerais",
      blockLabel: "Conhecimentos gerais",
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
      text: "Síndrome do impacto do ombro, fase dolorosa aguda. Conduta fisioterapêutica mais adequada INICIALMENTE inclui:",
      options: {
        A: "fortes alongamentos em abdução máxima com carga.",
        B: "repouso relativo, modulação da dor, exercícios dentro da arco indolor e progresses graduais.",
        C: "cirurgia imediata como única opção.",
        D: "imobilização rígida por 6 meses.",
      },
      correct: "B",
      explanation:
        "Manejo conservador começa por controle de dor, anti-inflamatório (médico), exercícios submáximos e educação.",
      whyWrong: {
        A: "Piora irritação tendínea no agudo.",
        C: "Cirurgia não é primeira linha na maioria dos casos agudos.",
        D: "Imobilização prolongada prejudica colágeno e mobilidade.",
      },
      miniAula:
        "Fases de Snyder/Neer ou abordagem clínica: controle de dor → restabelecimento arco → força escapular.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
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
      text: "Paciente pós-operatório imediato de cirurgia bariátrica. Fisioterapia respiratória precauções incluem:",
      options: {
        A: "incentivar tosse vigorosa sem suporte abdominal no 1º dia se houver dor intensa sem orientação.",
        B: "expansão pulmonar, mobilização precoce e proteção de feridas conforme equipe cirúrgica.",
        C: "repouso absoluto na cama por 14 dias sem mobilizar.",
        D: "hiperventilação voluntária prolongada sem monitorização.",
      },
      correct: "B",
      explanation:
        "Previne complicações pulmonares e tromboembólicas; respeitar dor, incisões e protocolo da cirurgia.",
      whyWrong: {
        A: "Pode comprometer conforto e ferida sem adaptação.",
        C: "Imobilização prolongada aumenta risco.",
        D: "Risco de distúrbios gasométricos.",
      },
      miniAula:
        "Cirurgia abdominal alta: espirômetro de incentivo, deambulação, prevenção de atelectasia.",
    },
    {
      block: "fisioterapia",
      blockLabel: "Fisioterapia",
      text: "Linfedema secundário pós-câncer de mama. Componente da terapia complexa descongestiva (TCD) é:",
      options: {
        A: "retirar a pele ao sol sem proteção por horas.",
        B: "drenagem linfática manual, bandagens de compressão multicamadas, exercícios e cuidados com pele.",
        C: "imobilizar o braço indefinidamente.",
        D: "aplicar calor profundo local sem avaliação em fase aguda inflamatória.",
      },
      correct: "B",
      explanation:
        "TCD integra MLD, bandagem, exercício, higiene cutânea e, na fase de manutenção, mangas.",
      whyWrong: {
        A: "Risco de queimadura e piora inflamatória.",
        C: "Contraproducente para bombeamento muscular.",
        D: "Calor em fase aguda pode ser contraindicado.",
      },
      miniAula:
        "Estadiamento (ISL), cellulite/erisipela como urgência, diferença edema venoso vs. linfático.",
    },
  ];
  window.PROVA_QUESTIONS = (window.PROVA_QUESTIONS || []).concat(q);
})();
