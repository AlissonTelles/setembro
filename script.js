const conversationDisplay = document.getElementById("conversation-display");
const choicesArea = document.getElementById("choices-area");
const restartButton = document.getElementById("restart-button");

const sidebarButtons = document.querySelectorAll(".sidebar-menu .menu-item");
const topicButton = document.getElementById("topic-button");
const profileButton = document.getElementById("profile-button");
const configButton = document.getElementById("config-button");
const helpButton = document.getElementById("help-button");
const achievementsButton = document.getElementById("achievements-button");

const reviewButton = document.getElementById("review-button");
const toolsButton = document.getElementById("tools-button");

const hintButton = document.getElementById("hint-button");
const skipButton = document.getElementById("skip-button");

const topicTab = document.getElementById("topic-tab");
const profileTab = document.getElementById("profile-tab");
const configTab = document.getElementById("config-tab");
const helpTab = document.getElementById("help-tab");
const achievementsTab = document.getElementById("achievements-tab");

const reviewTab = document.getElementById("review-tab");
const toolsTab = document.getElementById("tools-tab");

const profileContent = document.getElementById("profile-content");
const configContent = document.getElementById("config-content");
const helpContent = document.getElementById("help-content");
const achievementsContent = document.getElementById("achievements-content");
const progressBar = document.getElementById("progress-bar");
const notificationArea = document.getElementById("notification-area");

const studentMemory = {
    answers: [],
    preferences: {
        theme: "dark",
        hintsEnabled: true,
        accentColor: "#00a183",
    },
    topics: {},
    askedQuestions: new Set(),
    currentQuestionData: null,
    currentStage: null,
    streak: 0,
    history: [],
    achievements: new Set(),
    xp: 0,
    level: 1,
    reviewQueue: [], 
};

const achievements = {
    first_correct_answer: {
        name: "Primeiro Acerto",
        description: "Responda a sua primeira pergunta corretamente.",
        icon: "🎯",
    },
    first_topic_complete: {
        name: "Tópico Concluído",
        description: "Finalize um tópico de estudo.",
        icon: "📚",
    },
    "5_streak": {
        name: "Químico Iniciante",
        description: "Acerte 5 perguntas em sequência.",
        icon: "🔥",
    },
    "10_streak": {
        name: "Químico Promissor",
        description: "Acerte 10 perguntas em sequência.",
        icon: "💥",
    },
    expert_in_fundamentos: {
        name: "Mestre em Fundamentos",
        description: "Complete o tópico Fundamentos Atômicos e Estrutura.",
        icon: "🔬",
    },
    level_5: {
        name: "Estudante Aplicado",
        description: "Alcance o Nível 5.",
        icon: "✨",
    },
    all_topics_unlocked: {
        name: "Dominador da Química",
        description: "Responda pelo menos uma pergunta em cada um dos 6 tópicos.",
        icon: "🏆",
    },
    used_molar_calc: {
        name: "Ferramenteiro",
        description: "Use a Calculadora Molar.",
        icon: "🛠️",
    },
};

const levelThresholds = [100, 250, 500, 800, 1200, 1700, 2300, 3000, 4000, 5000];

// Conteúdo de Química com mais de 60 perguntas em 6 tópicos
const allQuestions = {
    "Fundamentos Atômicos e Estrutura": [
        // 10 Perguntas
        { id: "a1", message: "Qual partícula atômica define o número atômico (Z) de um elemento?", topic: "Estrutura Atômica", lesson: "O número de **prótons** é a identidade do átomo.", choices: [{ text: "Prótons", isCorrect: true, feedback: "✅ Correto! O número de prótons (Z) define o elemento químico." }, { text: "Nêutrons", isCorrect: false, feedback: "❌ Nêutrons influenciam a massa e formam isótopos, mas não definem o elemento." }, { text: "Elétrons", isCorrect: false, feedback: "❌ Elétrons definem a carga do íon, mas não a identidade do elemento." }] },
        { id: "a2", message: "O que são isótopos?", topic: "Isótopos", lesson: "Átomos do mesmo elemento, mas com número diferente de **nêutrons** (e, portanto, massa diferente).", choices: [{ text: "Átomos com o mesmo número de nêutrons.", isCorrect: false, feedback: "❌ Seriam isótonos. Isótopos variam em nêutrons." }, { text: "Átomos com o mesmo número de prótons, mas diferente massa.", isCorrect: true, feedback: "✅ Exatamente! Ex: Carbono-12 e Carbono-14." }, { text: "Átomos com o mesmo número de massa, mas diferentes elementos.", isCorrect: false, feedback: "❌ Seriam isóbaros. Isótopos são do mesmo elemento." }] },
        { id: "a3", message: "Qual é a carga elétrica de um nêutron?", topic: "Partículas Fundamentais", lesson: "O nêutron, como o nome sugere, é **neutro**.", choices: [{ text: "Positiva (+1)", isCorrect: false, feedback: "❌ Positiva é a carga do próton." }, { text: "Negativa (-1)", isCorrect: false, feedback: "❌ Negativa é a carga do elétron." }, { text: "Nula (0)", isCorrect: true, feedback: "✅ Correto! O nêutron é eletricamente neutro." }] },
        { id: "a4", message: "Qual o nome do grupo 1 da Tabela Periódica?", topic: "Tabela Periódica", lesson: "Exceto o Hidrogênio, são metais muito reativos.", choices: [{ text: "Metais Alcalinos Terrosos", isCorrect: false, feedback: "❌ Alcalinos Terrosos é o grupo 2." }, { text: "Halogênios", isCorrect: false, feedback: "❌ Halogênios é o grupo 17." }, { text: "Metais Alcalinos", isCorrect: true, feedback: "✅ Correto! Inclui Lítio, Sódio e Potássio." }] },
        { id: "a5", message: "Qual o subnível energético que só pode comportar no máximo 6 elétrons?", topic: "Distribuição Eletrônica", lesson: "A ordem de capacidade é s=2, p=6, d=10, f=14.", choices: [{ text: "Subnível s", isCorrect: false, feedback: "❌ O subnível s comporta apenas 2 elétrons." }, { text: "Subnível p", isCorrect: true, feedback: "✅ Correto! O subnível p é dividido em três orbitais." }, { text: "Subnível d", isCorrect: false, feedback: "❌ O subnível d comporta 10 elétrons." }] },
        { id: "a6", message: "Quem propôs o modelo atômico conhecido como 'Pudim de Passas'?", topic: "Modelos Atômicos", lesson: "Este modelo propôs a ideia de que o átomo não era indivisível.", choices: [{ text: "Rutherford", isCorrect: false, feedback: "❌ Rutherford propôs o modelo planetário (núcleo e eletrosfera)." }, { text: "Dalton", isCorrect: false, feedback: "❌ Dalton propôs o modelo da bola de bilhar (indivisível)." }, { text: "Thomson", isCorrect: true, feedback: "✅ Exato! Thomson descobriu o elétron, levando ao modelo do pudim de passas." }] },
        { id: "a7", message: "Qual o período da Tabela Periódica é definido pelo número de...?", topic: "Tabela Periódica", lesson: "Períodos são as linhas horizontais.", choices: [{ text: "Nêutrons no núcleo.", isCorrect: false, feedback: "❌ O período está relacionado às camadas eletrônicas." }, { text: "Camadas eletrônicas (níveis de energia).", isCorrect: true, feedback: "✅ Correto! Ex: Elementos no 3º período têm 3 camadas (K, L, M)." }, { text: "Elétrons na camada de valência.", isCorrect: false, feedback: "❌ Este número define a família ou grupo (colunas)." }] },
        { id: "a8", message: "Qual o nome da família 18 (última coluna) da Tabela Periódica?", topic: "Tabela Periódica", lesson: "São caracterizados por serem pouco reativos.", choices: [{ text: "Calcogênios", isCorrect: false, feedback: "❌ Calcogênios é a família 16." }, { text: "Gases Nobres", isCorrect: true, feedback: "✅ Perfeito! O hélio, neônio e argônio são exemplos." }, { text: "Metais de Transição", isCorrect: false, feedback: "❌ Metais de Transição estão no bloco central (Grupos 3 a 12)." }] },
        { id: "a9", message: "O que é um cátion?", topic: "Íons", lesson: "Um íon pode ser formado pela perda ou ganho de elétrons.", choices: [{ text: "Um átomo que ganhou elétrons e tem carga negativa.", isCorrect: false, feedback: "❌ Isso é um ânion. Pense na letra 'T' de cátion como um sinal de mais." }, { text: "Um átomo que perdeu elétrons e tem carga positiva.", isCorrect: true, feedback: "✅ Isso mesmo! Cátions são íons positivos." }, { text: "Um átomo que possui um número maior de nêutrons.", isCorrect: false, feedback: "❌ Isso seria um isótopo com massa maior." }] },
        { id: "a10", message: "O que o Princípio da Incerteza de Heisenberg afirma?", topic: "Quântica", lesson: "É impossível determinar simultaneamente a posição e a velocidade de uma partícula subatômica.", choices: [{ text: "Não se pode saber o número de prótons de um elemento.", isCorrect: false, feedback: "❌ O número de prótons (Z) é bem definido." }, { text: "Não se pode determinar a posição e a velocidade de um elétron simultaneamente.", isCorrect: true, feedback: "✅ Correto! Uma medição afeta a outra, introduzindo incerteza." }, { text: "Os elétrons orbitam em trajetórias circulares bem definidas.", isCorrect: false, feedback: "❌ Isso é a falha do modelo de Bohr." }] },
    ],
    "Ligações Químicas e Forças Intermoleculares": [
        // 10 Perguntas
        { id: "l1", message: "Qual tipo de ligação ocorre entre um Metal e um Não-metal?", topic: "Ligações Iônicas", lesson: "Envolve a **transferência** de elétrons.", choices: [{ text: "Covalente", isCorrect: false, feedback: "❌ Covalente envolve o compartilhamento (entre não-metais)." }, { text: "Metálica", isCorrect: false, feedback: "❌ Metálica ocorre entre metais (mar de elétrons)." }, { text: "Iônica", isCorrect: true, feedback: "✅ Perfeito! Ocorre transferência e formação de íons (Ex: NaCl)." }] },
        { id: "l2", message: "A ligação Covalente ocorre pelo...?", topic: "Ligações Covalentes", lesson: "É o mecanismo primário para formar moléculas.", choices: [{ text: "Transferência de elétrons", isCorrect: false, feedback: "❌ Transferência é característica da ligação iônica." }, { text: "Compartilhamento de elétrons", isCorrect: true, feedback: "✅ Correto! Os átomos compartilham pares de elétrons para atingir a estabilidade." }, { text: "Atração entre íons opostos", isCorrect: false, feedback: "❌ Isso é a atração iônica (eletrostática)." }] },
        { id: "l3", message: "Qual a força intermolecular mais forte?", topic: "Forças Intermoleculares", lesson: "É crucial para a solubilidade de substâncias como a água.", choices: [{ text: "Dipolo induzido (Forças de London)", isCorrect: false, feedback: "❌ É a mais fraca, presente em todas as moléculas." }, { text: "Ligação de Hidrogênio", isCorrect: true, feedback: "✅ Exatamente! Ocorre quando H está ligado a N, O ou F. É a mais forte." }, { text: "Dipolo-Dipolo", isCorrect: false, feedback: "❌ É mais forte que London, mas mais fraca que a Ligação de H." }] },
        { id: "l4", message: "Qual a geometria molecular da molécula de água ($$H_2O$$)?", topic: "Geometria Molecular", lesson: "O oxigênio possui dois pares de elétrons não ligantes.", choices: [{ text: "Linear", isCorrect: false, feedback: "❌ Linear seria se não houvesse pares não ligantes no O." }, { text: "Trigonal Plana", isCorrect: false, feedback: "❌ Isso ocorre com 3 pares ligantes e 0 não ligantes." }, { text: "Angular (ou V)", isCorrect: true, feedback: "✅ Correto! Os dois pares não ligantes empurram os hidrogênios." }] },
        { id: "l5", message: "O que torna uma molécula 'apolar'?", topic: "Polaridade", lesson: "A polaridade é determinada pela geometria e pelo vetor momento dipolo resultante.", choices: [{ text: "A presença de ligações iônicas.", isCorrect: false, feedback: "❌ Compostos iônicos são sempre polares." }, { text: "O momento dipolar resultante ser zero (vetores se anulam).", isCorrect: true, feedback: "✅ Perfeito! Ex: $$CO_2$$ e $$CH_4$$." }, { text: "A geometria molecular ser angular.", isCorrect: false, feedback: "❌ Geometrias angulares (como $$H_2O$$) são geralmente polares." }] },
        { id: "l6", message: "Por que compostos iônicos geralmente têm altos pontos de fusão?", topic: "Propriedades dos Compostos", lesson: "A força de atração entre íons é muito intensa.", choices: [{ text: "Devido à fraca atração entre as moléculas (forças de London).", isCorrect: false, feedback: "❌ As atrações são muito fortes. É preciso muita energia para quebrá-las." }, { text: "Devido à forte atração eletrostática entre os íons (cátions e ânions).", isCorrect: true, feedback: "✅ Exato! O retículo cristalino é extremamente estável." }, { text: "Devido à solubilidade em água.", isCorrect: false, feedback: "❌ Solubilidade é outra propriedade, não relacionada diretamente ao alto ponto de fusão." }] },
        { id: "l7", message: "Qual é o nome do fenômeno que explica por que o gelo flutua na água líquida?", topic: "Ligação de Hidrogênio", lesson: "A água tem uma estrutura única quando sólida.", choices: [{ text: "Tensão superficial.", isCorrect: false, feedback: "❌ Tensão superficial explica a formação de gotas." }, { text: "Contração térmica.", isCorrect: false, feedback: "❌ A água se expande, ao contrário da maioria dos materiais." }, { text: "Estrutura cristalina aberta das ligações de hidrogênio.", isCorrect: true, feedback: "✅ Isso faz com que a densidade do gelo seja menor que a da água líquida." }] },
        { id: "l8", message: "O que é Eletronegatividade?", topic: "Conceitos de Ligação", lesson: "É uma propriedade periódica importante para a polaridade das ligações.", choices: [{ text: "A energia necessária para remover um elétron.", isCorrect: false, feedback: "❌ Isso é Energia de Ionização." }, { text: "A capacidade de um átomo de atrair elétrons em uma ligação.", isCorrect: true, feedback: "✅ Correto! O Flúor (F) é o elemento mais eletronegativo." }, { text: "A tendência de um átomo de ganhar um elétron.", isCorrect: false, feedback: "❌ Isso é Afinidade Eletrônica." }] },
        { id: "l9", message: "Qual é a hibridização do carbono em um alcano (apenas ligações simples)?", topic: "Hibridização", lesson: "Conta-se o número de domínios (ligações sigma + pares não ligantes).", choices: [{ text: "$$sp$$", isCorrect: false, feedback: "❌ $$sp$$ ocorre em ligações triplas." }, { text: "$$sp^2$$", isCorrect: false, feedback: "❌ $$sp^2$$ ocorre em ligações duplas." }, { text: "$$sp^3$$", isCorrect: true, feedback: "✅ Correto! O carbono forma 4 ligações sigma (simples)." }] },
        { id: "l10", message: "Qual o tipo de ligação presente no $$N_2$$?", topic: "Ligações Covalentes", lesson: "O nitrogênio precisa de três elétrons para se estabilizar.", choices: [{ text: "Ligação simples", isCorrect: false, feedback: "❌ $$N_2$$ precisa de 6 elétrons compartilhados." }, { text: "Ligação dupla", isCorrect: false, feedback: "❌ Isso seria $$O_2$$, que precisa de 4 elétrons compartilhados." }, { text: "Ligação tripla", isCorrect: true, feedback: "✅ Exato! Cada átomo de N compartilha 3 elétrons com o outro." }] },
    ],
    "Reações, Estequiometria e Cálculos": [
        // 10 Perguntas
        { id: "r1", message: "O que é Estequiometria?", topic: "Introdução à Estequiometria", lesson: "É a matemática da Química.", choices: [{ text: "O estudo da velocidade das reações.", isCorrect: false, feedback: "❌ Isso é Cinética Química." }, { text: "O cálculo das quantidades de reagentes e produtos em uma reação.", isCorrect: true, feedback: "✅ Correto! É essencial para prever rendimentos." }, { text: "O estudo das trocas de calor em reações.", isCorrect: false, feedback: "❌ Isso é Termoquímica." }] },
        { id: "r2", message: "Qual o coeficiente estequiométrico do $$H_2O$$ na reação: $$2H_2 + O_2 \\rightarrow XH_2O$$?", topic: "Balanceamento", lesson: "O número de átomos deve ser igual antes e depois da seta.", choices: [{ text: "1", isCorrect: false, feedback: "❌ Tente balancear os átomos de Oxigênio." }, { text: "2", isCorrect: true, feedback: "✅ Isso mesmo! $$2H_2 + O_2 \\rightarrow 2H_2O$$. (4 H e 2 O em cada lado)." }, { text: "3", isCorrect: false, feedback: "❌ Isso desbalancearia os átomos de Hidrogênio." }] },
        { id: "r3", message: "O que é um Reagente Limitante?", topic: "Reagente Limitante", lesson: "É o reagente que dita o fim da reação.", choices: [{ text: "O reagente que sobra no final da reação.", isCorrect: false, feedback: "❌ O que sobra é o reagente em excesso." }, { text: "O reagente que é consumido primeiro e limita a produção.", isCorrect: true, feedback: "✅ Perfeito! Ele é o 'ingrediente' que acaba." }, { text: "O produto de uma reação, com menor rendimento.", isCorrect: false, feedback: "❌ Reagentes estão no lado esquerdo da equação." }] },
        { id: "r4", message: "Na CNTP (Condições Normais de Temperatura e Pressão), qual o volume ocupado por 1 mol de qualquer gás ideal?", topic: "Volume Molar", lesson: "É um valor constante nas CNTP.", choices: [{ text: "1,0 L", isCorrect: false, feedback: "❌ 1 litro é muito pouco. Lembre-se, gás ocupa muito volume." }, { text: "22,4 L", isCorrect: true, feedback: "✅ Correto! $22,4 L/mol$." }, { text: "6,02 x 10²³ L", isCorrect: false, feedback: "❌ Este é o número de Avogadro (partículas), não o volume." }] },
        { id: "r5", message: "Qual a classificação da reação $$AB + C \\rightarrow AC + B$$?", topic: "Tipos de Reações", lesson: "Apenas um elemento substitui outro no composto.", choices: [{ text: "Dupla-troca", isCorrect: false, feedback: "❌ Dupla-troca envolve a troca entre dois compostos ($$AB + CD \\rightarrow AD + CB$$)." }, { text: "Síntese (Adição)", isCorrect: false, feedback: "❌ Síntese forma um único produto ($$A + B \\rightarrow AB$$)." }, { text: "Simples-troca (Deslocamento)", isCorrect: true, feedback: "✅ Exato! O elemento C desloca o elemento B do composto AB." }] },
        { id: "r6", message: "O que significa 'rendimento de 100%' em uma reação química?", topic: "Rendimento", lesson: "Rendimento é a razão entre a quantidade real e a quantidade teórica.", choices: [{ text: "A reação ocorreu sem necessidade de catalisador.", isCorrect: false, feedback: "❌ Catalisadores aceleram, mas não garantem 100%." }, { text: "Toda a massa do reagente limitante foi convertida no produto.", isCorrect: true, feedback: "✅ Perfeito! É o rendimento teórico máximo." }, { text: "Os reagentes estavam na proporção estequiométrica exata.", isCorrect: false, feedback: "❌ A proporção estequiométrica garante que não há excesso, mas não o rendimento." }] },
        { id: "r7", message: "Qual a função da constante de ionização da água ($$K_w$$) a $$25°C$$?", topic: "Equilíbrio Iônico", lesson: "O $$K_w$$ é $$[H^+][OH^-]$$ e é um valor fixo.", choices: [{ text: "$$1,0 \\times 10^{-7} mol^2/L^2$$", isCorrect: false, feedback: "❌ Você esqueceu de dobrar o expoente. Lembre-se que é $$[H^+]$$ vezes $$[OH^-]$$." }, { text: "$$1,0 \\times 10^{-14} mol^2/L^2$$", isCorrect: true, feedback: "✅ Isso mesmo! Isso implica que, em água pura, o $$pH$$ é 7." }, { text: "$$1,0 \\times 10^{-10} mol^2/L^2$$", isCorrect: false, feedback: "❌ Este valor é muito baixo para a água a $25°C$." }] },
        { id: "r8", message: "Como a velocidade de uma reação geralmente se comporta com o aumento da temperatura?", topic: "Cinética Química", lesson: "Aumentar a energia das moléculas aumenta a chance de colisão eficaz.", choices: [{ text: "Diminui, pois as moléculas têm menos tempo para reagir.", isCorrect: false, feedback: "❌ O aumento de temperatura geralmente acelera tudo." }, { text: "Aumenta, devido ao aumento da frequência e energia das colisões.", isCorrect: true, feedback: "✅ Correto! Mais energia cinética resulta em mais 'colisões eficazes'." }, { text: "Não se altera, a velocidade depende apenas do catalisador.", isCorrect: false, feedback: "❌ O catalisador altera, mas a temperatura também é um fator crucial." }] },
        { id: "r9", message: "Qual o valor do $$pH$$ de uma solução cuja concentração de íons $$H^+$$ é $$1,0 \times 10^{-3} mol/L$$?", topic: "pH e pOH", lesson: "O $$pH$$ é $$-\\log[H^+]$$.", choices: [{ text: "11", isCorrect: false, feedback: "❌ 11 seria o $$pOH$$ se o $$pH$$ fosse 3. Lembre-se da relação $pH + pOH = 14$." }, { text: "3", isCorrect: true, feedback: "✅ Exato! $$pH = -\\log(10^{-3}) = 3$$." }, { text: "7", isCorrect: false, feedback: "❌ 7 é o $$pH$$ neutro." }] },
        { id: "r10", message: "O que é um Eletrólito?", topic: "Soluções e Eletrólitos", lesson: "São essenciais para a condução de eletricidade em solução.", choices: [{ text: "Uma substância que não conduz eletricidade.", isCorrect: false, feedback: "❌ Eletrólitos conduzem eletricidade." }, { text: "Uma substância que forma íons quando dissolvida em água.", isCorrect: true, feedback: "✅ Correto! Esses íons livres são os responsáveis pela condução." }, { text: "Um solvente que possui alta polaridade.", isCorrect: false, feedback: "❌ O solvente é apenas o meio; o eletrólito é a substância dissolvida." }] },
    ],
    "Termoquímica e Cinética": [
        // 10 Perguntas
        { id: "t1", message: "Uma reação que libera calor para o ambiente é classificada como...?", topic: "Termoquímica", lesson: "O $$ \\Delta H $$ é negativo.", choices: [{ text: "Endotérmica", isCorrect: false, feedback: "❌ Endotérmica absorve calor (esfria o ambiente)." }, { text: "Exotérmica", isCorrect: true, feedback: "✅ Perfeito! A energia é liberada (Esquenta o ambiente). Ex: Combustão." }, { text: "Isotérmica", isCorrect: false, feedback: "❌ Isotérmica mantém a temperatura constante (não há troca de calor)." }] },
        { id: "t2", message: "O que representa a 'Energia de Ativação' em uma reação?", topic: "Cinética Química", lesson: "É a barreira que a reação precisa superar.", choices: [{ text: "O calor liberado pela reação.", isCorrect: false, feedback: "❌ O calor liberado é o $\\Delta H$." }, { text: "A energia mínima necessária para iniciar a reação.", isCorrect: true, feedback: "✅ Exato! O catalisador age diminuindo essa barreira." }, { text: "A energia dos produtos menos a dos reagentes.", isCorrect: false, feedback: "❌ Isso é o $\\Delta H$ da reação." }] },
        { id: "t3", message: "Como um catalisador afeta uma reação química?", topic: "Catalisadores", lesson: "Ele oferece um 'caminho alternativo' com menor energia.", choices: [{ text: "Aumenta o $\\Delta H$ da reação.", isCorrect: false, feedback: "❌ O $\\Delta H$ (termodinâmica) não é alterado pelo catalisador." }, { text: "Diminui a Energia de Ativação, acelerando a reação.", isCorrect: true, feedback: "✅ Correto! Ele aumenta a velocidade sem ser consumido." }, { text: "Aumenta a concentração dos produtos.", isCorrect: false, feedback: "❌ Não afeta o equilíbrio ou a concentração final." }] },
        { id: "t4", message: "Qual o nome da lei que afirma que o calor total de uma reação é o mesmo, independente das etapas intermediárias?", topic: "Lei de Hess", lesson: "Permite calcular o $\\Delta H$ através de reações intermediárias.", choices: [{ text: "Lei de Lavoisier (Lei da Conservação da Massa).", isCorrect: false, feedback: "❌ Lavoisier trata da massa." }, { text: "Lei de Hess", isCorrect: true, feedback: "✅ Fantástico! A Termoquímica usa a Lei de Hess para calcular o $\\Delta H$." }, { text: "Lei de Proust (Lei das Proporções Constantes).", isCorrect: false, feedback: "❌ Proust trata de proporções estequiométricas." }] },
        { id: "t5", message: "O que é Entropia ($$S$$)?", topic: "Termodinâmica", lesson: "É a medida da desordem de um sistema.", choices: [{ text: "A quantidade de energia livre para realizar trabalho.", isCorrect: false, feedback: "❌ Isso é a Energia Livre de Gibbs ($\\Delta G$)." }, { text: "A energia térmica total de um sistema.", isCorrect: false, feedback: "❌ Isso é a Entalpia ($\\Delta H$)." }, { text: "O grau de desordem ou aleatoriedade de um sistema.", isCorrect: true, feedback: "✅ Exato! O derretimento do gelo aumenta a entropia ($\\Delta S > 0$)." }] },
        { id: "t6", message: "Qual fator **não** altera a velocidade de uma reação?", topic: "Cinética Química", lesson: "A velocidade depende da frequência e energia das colisões.", choices: [{ text: "Concentração dos reagentes.", isCorrect: false, feedback: "❌ Mais concentração = mais colisões = mais velocidade." }, { text: "O valor da Entalpia ($\\Delta H$).", isCorrect: true, feedback: "✅ Correto! $\\Delta H$ é termodinâmica (equilíbrio), não cinética (velocidade)." }, { text: "Superfície de contato dos reagentes.", isCorrect: false, feedback: "❌ Mais superfície = mais contato = mais velocidade." }] },
        { id: "t7", message: "Qual a unidade mais comum para medir a velocidade de uma reação química?", topic: "Cinética Química", lesson: "Mede-se a variação da concentração em relação ao tempo.", choices: [{ text: "Joules por Mol ($$J/mol$$).", isCorrect: false, feedback: "❌ Essa é a unidade de Entalpia ou Energia." }, { text: "Mol por Litro vezes segundo ($$mol/L\\cdot s$$).", isCorrect: true, feedback: "✅ Correto! Variação de concentração em função do tempo." }, { text: "Gramas por Mol ($$g/mol$$).", isCorrect: false, feedback: "❌ Essa é a unidade de Massa Molar." }] },
        { id: "t8", message: "O que acontece com o $\\Delta H$ (entalpia) se a reação for invertida?", topic: "Lei de Hess", lesson: "Inverter a reação inverte o sinal da energia.", choices: [{ text: "Permanece o mesmo.", isCorrect: false, feedback: "❌ O valor permanece, mas o sinal deve mudar." }, { text: "O sinal é invertido (de positivo para negativo ou vice-versa).", isCorrect: true, feedback: "✅ Exato! Se a ida é exotérmica, a volta é endotérmica." }, { text: "É multiplicado pelo coeficiente estequiométrico.", isCorrect: false, feedback: "❌ O valor é multiplicado se a equação for multiplicada." }] },
        { id: "t9", message: "O que a **entalpia de formação** de uma substância simples (em seu estado padrão) é sempre igual a?", topic: "Entalpia de Formação", lesson: "A formação a partir de si mesma não custa energia.", choices: [{ text: "Zero", isCorrect: true, feedback: "✅ Correto! Por definição, a entalpia de formação do estado padrão é 0 (Ex: $$O_2(g)$$, $$C(grafite)$$)." }, { text: "Um valor positivo.", isCorrect: false, feedback: "❌ Isso seria o caso de uma substância complexa formada por reação endotérmica." }, { text: "Um valor negativo.", isCorrect: false, feedback: "❌ Isso seria o caso de uma substância complexa formada por reação exotérmica." }] },
        { id: "t10", message: "Por que o carvão (sólido) queima mais rápido quando em pó?", topic: "Cinética Química", lesson: "Trata-se do contato entre as partículas.", choices: [{ text: "Aumenta a energia de ativação.", isCorrect: false, feedback: "❌ O pó não afeta a energia de ativação, mas sim a área de contato." }, { text: "Diminui o calor da reação ($\\Delta H$).", isCorrect: false, feedback: "❌ $\\Delta H$ é o mesmo." }, { text: "Aumenta a superfície de contato.", isCorrect: true, feedback: "✅ Exato! Mais área de contato significa mais colisões eficazes em menos tempo." }] },
    ],
    "Eletroquímica e Eletricidade": [
        // 10 Perguntas
        { id: "e1", message: "O que acontece com o Zinco (Zn) no ânodo de uma pilha (célula galvânica)?", topic: "Pilhas e Células Galvânicas", lesson: "No ânodo (polo negativo), ocorre **oxidação**.", choices: [{ text: "Ganha elétrons e sofre redução.", isCorrect: false, feedback: "❌ O ânodo é onde ocorre a perda de elétrons." }, { text: "Perde elétrons e sofre oxidação.", isCorrect: true, feedback: "✅ Correto! $$Zn \\rightarrow Zn^{2+} + 2e^-$$. A oxidação é a perda." }, { text: "É inerte e não reage.", isCorrect: false, feedback: "❌ O ânodo é sempre o eletrodo que reage ativamente na pilha." }] },
        { id: "e2", message: "Qual o nome do processo que utiliza eletricidade para forçar uma reação não espontânea a ocorrer?", topic: "Eletrólise", lesson: "É o oposto de uma pilha.", choices: [{ text: "Eletrólise", isCorrect: true, feedback: "✅ Perfeito! A eletrólise é um processo não espontâneo que exige energia elétrica (Ex: Produção de Cloro)." }, { text: "Corrosão", isCorrect: false, feedback: "❌ Corrosão é uma oxidação espontânea." }, { text: "Galvanização", isCorrect: false, feedback: "❌ Galvanização é uma aplicação da eletrólise (revestimento), não o processo em si." }] },
        { id: "e3", message: "Qual o agente oxidante em uma reação Redox?", topic: "Oxirredução (Redox)", lesson: "O agente oxidante **causa** a oxidação em outro e ele próprio se **reduz**.", choices: [{ text: "A substância que perde elétrons (sofre oxidação).", isCorrect: false, feedback: "❌ Isso é o agente redutor." }, { text: "A substância que ganha elétrons (sofre redução).", isCorrect: true, feedback: "✅ Correto! Ao ganhar elétrons, ele causa a perda (oxidação) no outro." }, { text: "O catalisador da reação.", isCorrect: false, feedback: "❌ Catalisadores aceleram, mas não definem a oxirredução." }] },
        { id: "e4", message: "Na Eletrólise, o polo positivo é chamado de...?", topic: "Eletrólise vs Pilhas", lesson: "O polo positivo (ânodo) atrai os ânions.", choices: [{ text: "Cátodo, onde ocorre a oxidação.", isCorrect: false, feedback: "❌ Cátodo atrai cátions (negativo) e ocorre redução." }, { text: "Ânodo, onde ocorre a redução.", isCorrect: false, feedback: "❌ No ânodo ocorre a oxidação." }, { text: "Ânodo, onde ocorre a oxidação.", isCorrect: true, feedback: "✅ Exato! Os ânions (negativos) são oxidados no ânodo (positivo)." }] },
        { id: "e5", message: "O que o potencial de redução ($$E^0$$) mede?", topic: "Potenciais Padrão", lesson: "Define se uma reação será espontânea ($\\Delta E > 0$).", choices: [{ text: "A tendência de uma espécie em perder elétrons.", isCorrect: false, feedback: "❌ Isso seria o potencial de oxidação." }, { text: "A tendência de uma espécie em ganhar elétrons (sofrer redução).", isCorrect: true, feedback: "✅ Correto! Quanto maior o $$E^0$$, maior a tendência de redução." }, { text: "A energia de ativação da reação.", isCorrect: false, feedback: "❌ O potencial de redução é um conceito eletroquímico/termodinâmico." }] },
        { id: "e6", message: "Qual a função primária da Ponte Salina em uma célula galvânica?", topic: "Pilha", lesson: "É crucial para manter a neutralidade de carga.", choices: [{ text: "Conduzir os elétrons entre o ânodo e o cátodo.", isCorrect: false, feedback: "❌ Os elétrons fluem pelo fio externo." }, { text: "Manter a neutralidade elétrica das soluções.", isCorrect: true, feedback: "✅ Perfeito! Permite o fluxo de íons e evita o acúmulo de carga nos beckers." }, { text: "Separar os dois eletrodos.", isCorrect: false, feedback: "❌ O fio e o líquido já os separam, a ponte tem uma função iônica." }] },
        { id: "e7", message: "O que o número de Oxidação (Nox) do Oxigênio é tipicamente na maioria dos seus compostos?", topic: "Número de Oxidação", lesson: "O Oxigênio é o segundo elemento mais eletronegativo.", choices: [{ text: "+2", isCorrect: false, feedback: "❌ +2 só ocorre no $$OF_2$$." }, { text: "-2", isCorrect: true, feedback: "✅ Correto! Em peróxidos ($$H_2O_2$$), é -1." }, { text: "-1", isCorrect: false, feedback: "❌ -1 é o Nox em peróxidos." }] },
        { id: "e8", message: "O que um potencial de célula positivo ($$ \\Delta E > 0 $$) indica?", topic: "Espontaneidade", lesson: "O potencial total é $$E^0_{red} + E^0_{ox}$$.", choices: [{ text: "A reação é não espontânea.", isCorrect: false, feedback: "❌ Não espontânea tem $\\Delta E < 0$ (eletrolítica)." }, { text: "A reação é espontânea (como em uma pilha).", isCorrect: true, feedback: "✅ Exato! Pilhas (células galvânicas) têm potencial positivo." }, { text: "A reação não ocorre.", isCorrect: false, feedback: "❌ Isso indicaria $\\Delta E = 0$ ou $\\Delta E < 0$." }] },
        { id: "e9", message: "O que ocorre no Cátodo em **qualquer** célula eletroquímica (Pilha ou Eletrólise)?", topic: "Terminologia", lesson: "Redução atrai Cátions.", choices: [{ text: "Oxidação", isCorrect: false, feedback: "❌ Oxidação ocorre no ânodo." }, { text: "Redução", isCorrect: true, feedback: "✅ Correto! A regra 'CROA': Cátodo Redução, Ânodo Oxidação." }, { text: "Aumento do Nox", isCorrect: false, feedback: "❌ O aumento do Nox é oxidação." }] },
        { id: "e10", message: "Qual o número de Oxidação do Enxofre (S) no $$H_2SO_4$$?", topic: "Cálculo de Nox", lesson: "Lembre-se: $$H=+1$$, $$O=-2$$. O total é zero.", choices: [{ text: "+4", isCorrect: false, feedback: "❌ O Nox do S é mais alto. $$2(+1) + S + 4(-2) = 0$$" }, { text: "+6", isCorrect: true, feedback: "✅ Perfeito! $$2 + S - 8 = 0 \\rightarrow S = +6$$." }, { text: "-2", isCorrect: false, feedback: "❌ -2 seria o Nox do S no $$H_2S$$." }] },
    ],
    "Química Orgânica (Introdução)": [
        // 10 Perguntas
        { id: "o1", message: "O que são Alifáticos?", topic: "Classificação de Cadeias", lesson: "São cadeias abertas (não formam anéis).", choices: [{ text: "Cadeias fechadas que contêm o Benzeno.", isCorrect: false, feedback: "❌ Isso seria um composto Aromático." }, { text: "Cadeias abertas, acíclicas.", isCorrect: true, feedback: "✅ Correto! Ex: Alcanos, alcenos e alcinos de cadeia aberta." }, { text: "Compostos com heteroátomo na cadeia.", isCorrect: false, feedback: "❌ A presença de heteroátomo classifica a cadeia como heterogênea." }] },
        { id: "o2", message: "O que caracteriza a função 'Álcool'?", topic: "Funções Oxigenadas", lesson: "O grupo funcional é a **Hidroxila** (OH) ligada a um carbono **saturado**.", choices: [{ text: "Grupo Hidroxila ligado a Carbono insaturado.", isCorrect: false, feedback: "❌ Isso seria um Enol (dupla ligação) ou Fenol (anel aromático)." }, { text: "Grupo Carbonila (C=O).", isCorrect: false, feedback: "❌ Isso é Aldeído ou Cetona." }, { text: "Grupo Hidroxila (-OH) ligado a Carbono saturado.", isCorrect: true, feedback: "✅ Exato! O metanol e o etanol são exemplos." }] },
        { id: "o3", message: "Qual a fórmula geral dos Alcanos?", topic: "Hidrocarbonetos", lesson: "São saturados (apenas ligações simples).", choices: [{ text: "$$C_nH_{2n-2}$$", isCorrect: false, feedback: "❌ Esta é a fórmula para alcinos." }, { text: "$$C_nH_{2n+2}$$", isCorrect: true, feedback: "✅ Correto! Ex: Metano ($$CH_4$$), Etano ($$C_2H_6$$)." }, { text: "$$C_nH_{2n}$$", isCorrect: false, feedback: "❌ Esta é a fórmula para alcenos e cicloalcanos." }] },
        { id: "o4", message: "Qual o nome do fenômeno onde dois compostos têm a mesma fórmula molecular, mas estruturas diferentes?", topic: "Isomeria", lesson: "Significa 'partes iguais'.", choices: [{ text: "Aromaticidade", isCorrect: false, feedback: "❌ Aromaticidade se refere à estabilidade de anéis." }, { text: "Hibridização", isCorrect: false, feedback: "❌ Hibridização é a mistura de orbitais atômicos." }, { text: "Isomeria", isCorrect: true, feedback: "✅ Perfeito! Isômeros têm a mesma fórmula ($$C_xH_y$$), mas diferem em propriedades." }] },
        { id: "o5", message: "Qual o grupo funcional das Aminas?", topic: "Funções Nitrogenadas", lesson: "Derivados da amônia ($$NH_3$$).", choices: [{ text: "$$-NO_2$$ (Nitro)", isCorrect: false, feedback: "❌ $$NO_2$$ é o grupo nitro, presente em nitrocompostos." }, { text: "$$-NH_2$$ (Amino)", isCorrect: true, feedback: "✅ Correto! Podem ser primárias, secundárias ou terciárias." }, { text: "$$-COOH$$ (Carboxila)", isCorrect: false, feedback: "❌ $$COOH$$ é o grupo do ácido carboxílico." }] },
        { id: "o6", message: "O que é um Carbono Quaternário?", topic: "Classificação do Carbono", lesson: "A classificação depende do número de outros carbonos ligados.", choices: [{ text: "Um carbono ligado a 1 outro carbono.", isCorrect: false, feedback: "❌ É um carbono primário." }, { text: "Um carbono ligado a 4 outros carbonos.", isCorrect: true, feedback: "✅ Exato! É o carbono com a maior quantidade de vizinhos." }, { text: "Um carbono com 4 hidrogênios ligados.", isCorrect: false, feedback: "❌ Isso é um carbono primário ou o metano." }] },
        { id: "o7", message: "Qual a função que resulta da reação entre um Ácido Carboxílico e um Álcool (Esterificação)?", topic: "Reações Orgânicas", lesson: "É uma reação de condensação que forma água.", choices: [{ text: "Éter", isCorrect: false, feedback: "❌ Éter tem a forma $$R-O-R$$." }, { text: "Éster", isCorrect: true, feedback: "✅ Isso mesmo! Ésteres são responsáveis pelo aroma das frutas." }, { text: "Aldeído", isCorrect: false, feedback: "❌ Aldeído tem o grupo carbonila na extremidade." }] },
        { id: "o8", message: "Qual o tipo de cadeia que possui um átomo diferente de Carbono ou Hidrogênio inserido entre carbonos?", topic: "Classificação de Cadeias", lesson: "O termo refere-se a 'diferente'.", choices: [{ text: "Homogênea", isCorrect: false, feedback: "❌ Homogênea só possui Carbonos e Hidrogênios na cadeia principal." }, { text: "Heterogênea", isCorrect: true, feedback: "✅ Correto! O átomo diferente é chamado de **Heteroátomo** (ex: O, N, S)." }, { text: "Saturada", isCorrect: false, feedback: "❌ Saturada refere-se ao tipo de ligação (simples)." }] },
        { id: "o9", message: "O que é um grupo Vinil?", topic: "Radicais Orgânicos", lesson: "É o radical formado pela retirada de um Hidrogênio do eteno.", choices: [{ text: "$$-CH_3$$", isCorrect: false, feedback: "❌ Isso é o radical Metil." }, { text: "$$-CH_2-CH_3$$", isCorrect: false, feedback: "❌ Isso é o radical Etil." }, { text: "$$-CH=CH_2$$", isCorrect: true, feedback: "✅ Exato! Radical de dois carbonos com uma ligação dupla." }] },
        { id: "o10", message: "Qual é a função que possui o grupo funcional $$R-O-R'$$?", topic: "Funções Oxigenadas", lesson: "Possui um átomo de Oxigênio ligando duas cadeias orgânicas.", choices: [{ text: "Fenol", isCorrect: false, feedback: "❌ Fenol é um -OH ligado diretamente a um anel benzênico." }, { text: "Éter", isCorrect: true, feedback: "✅ Correto! O oxigênio é o heteroátomo entre dois grupos alquila/arila." }, { text: "Cetona", isCorrect: false, feedback: "❌ Cetona tem o $$C=O$$ entre dois carbonos." }] },
    ],
    "Gases e Soluções": [
        // 10 Perguntas
        { id: "g1", message: "A pressão e o volume de um gás são inversamente proporcionais, mantendo a temperatura constante. Qual lei de gás é essa?", topic: "Leis dos Gases", lesson: "Lembre-se da fórmula $$P_1V_1 = P_2V_2$$ (T constante).", choices: [{ text: "Lei de Charles", isCorrect: false, feedback: "❌ Charles lida com V e T (P constante)." }, { text: "Lei de Boyle-Mariotte", isCorrect: true, feedback: "✅ Correto! P e V são inversamente proporcionais." }, { text: "Lei de Gay-Lussac", isCorrect: false, feedback: "❌ Gay-Lussac lida com P e T (V constante)." }] },
        { id: "g2", message: "O que a **molalidade** (w) mede?", topic: "Concentração das Soluções", lesson: "A molalidade usa a massa do solvente no denominador.", choices: [{ text: "Mols de soluto por Litro de solução.", isCorrect: false, feedback: "❌ Isso é Molaridade (M)." }, { text: "Mols de soluto por Litro de solvente.", isCorrect: false, feedback: "❌ O denominador é massa, não volume." }, { text: "Mols de soluto por quilograma de solvente.", isCorrect: true, feedback: "✅ Exato! $$w = mol_{soluto} / kg_{solvente}$$." }] },
        { id: "g3", message: "Qual o valor do **zero absoluto** na escala Celsius?", topic: "Temperatura", lesson: "É o ponto onde o movimento molecular cessa teoricamente.", choices: [{ text: "0 °C", isCorrect: false, feedback: "❌ 0 °C é o ponto de congelamento da água." }, { text: "-273,15 °C", isCorrect: true, feedback: "✅ Correto! Corresponde a 0 Kelvin." }, { text: "100 °C", isCorrect: false, feedback: "❌ 100 °C é o ponto de ebulição da água." }] },
        { id: "g4", message: "Qual o nome dado à dissolução de um soluto em um solvente que **absorve** calor (esfria o sistema)?", topic: "Soluções e Termoquímica", lesson: "A absorção de energia significa $\\Delta H > 0$.", choices: [{ text: "Dissolução Exotérmica", isCorrect: false, feedback: "❌ Exotérmica libera calor (aquece)." }, { text: "Dissolução Isotérmica", isCorrect: false, feedback: "❌ Isotérmica não tem troca de calor." }, { text: "Dissolução Endotérmica", isCorrect: true, feedback: "✅ Perfeito! Absorve calor do ambiente, resfriando-o." }] },
        { id: "g5", message: "Em uma solução aquosa saturada, qual a relação entre a taxa de dissolução e a taxa de precipitação?", topic: "Equilíbrio de Solubilidade", lesson: "Saturada é o ponto de equilíbrio.", choices: [{ text: "A taxa de dissolução é maior.", isCorrect: false, feedback: "❌ Seria uma solução insaturada." }, { text: "As duas taxas são iguais (Equilíbrio Dinâmico).", isCorrect: true, feedback: "✅ Correto! Dissolve o que precipita, mantendo a concentração constante." }, { text: "A taxa de precipitação é maior.", isCorrect: false, feedback: "❌ Seria uma solução supersaturada ou em precipitação." }] },
        { id: "g6", message: "A diminuição da pressão de vapor de um solvente ao adicionar um soluto não volátil é uma propriedade...?", topic: "Propriedades Coligativas", lesson: "É a tonoscopia.", choices: [{ text: "Intensiva", isCorrect: false, feedback: "❌ Propriedades intensivas não dependem da quantidade." }, { text: "Coligativa", isCorrect: true, feedback: "✅ Exato! As propriedades coligativas dependem apenas da concentração de partículas do soluto." }, { text: "Extensiva", isCorrect: false, feedback: "❌ Propriedades extensivas dependem da quantidade de matéria." }] },
        { id: "g7", message: "Como a solubilidade de um gás em um líquido é afetada por um aumento de pressão?", topic: "Solubilidade de Gases", lesson: "Lei de Henry.", choices: [{ text: "Diminui, pois as moléculas gasosas se expandem.", isCorrect: false, feedback: "❌ Aumentar a pressão 'empurra' o gás para dentro do líquido." }, { text: "Aumenta, de acordo com a Lei de Henry.", isCorrect: true, feedback: "✅ Correto! Mais pressão = mais gás dissolvido (Ex: Refrigerantes)." }, { text: "Permanece a mesma, pois a solubilidade depende apenas da temperatura.", isCorrect: false, feedback: "❌ A pressão é um fator crucial para gases." }] },
        { id: "g8", message: "Qual a unidade mais usada para a concentração de poluentes (concentração muito baixa)?", topic: "Concentração das Soluções", lesson: "Concentrações em partes por milhão (ppm).", choices: [{ text: "Molaridade (mol/L).", isCorrect: false, feedback: "❌ A molaridade é muito alta para poluentes." }, { text: "Partes por milhão (ppm).", isCorrect: true, feedback: "✅ Correto! Indica quantos miligramas de soluto existem em 1 kg de solução." }, { text: "Densidade ($$g/mL$$).", isCorrect: false, feedback: "❌ Densidade é massa/volume, não uma medida de concentração de soluto." }] },
        { id: "g9", message: "Em um processo de Osmose, a água se move de uma área de...?", topic: "Propriedades Coligativas", lesson: "A água se move para diluir a solução mais concentrada.", choices: [{ text: "Maior concentração de soluto para menor concentração.", isCorrect: false, feedback: "❌ A água se move do soluto 'fraco' para o 'forte'." }, { text: "Maior concentração de água (solução diluída) para menor concentração de água.", isCorrect: true, feedback: "✅ Exato! A água vai para o lado mais 'salgado' (maior concentração de soluto)." }, { text: "Menor temperatura para maior temperatura.", isCorrect: false, feedback: "❌ A osmose é ditada pela diferença de concentração." }] },
        { id: "g10", message: "Em qual estado da matéria as moléculas têm a maior entropia (desordem)?", topic: "Gases e Entropia", lesson: "A entropia aumenta de sólido para líquido e para gás.", choices: [{ text: "Sólido", isCorrect: false, feedback: "❌ Sólidos têm ordem máxima (menor entropia)." }, { text: "Líquido", isCorrect: false, feedback: "❌ Líquidos têm mais desordem que sólidos, mas menos que gases." }, { text: "Gasoso", isCorrect: true, feedback: "✅ Correto! As moléculas estão em movimento caótico e têm desordem máxima." }] },
    ],
    "Química Ambiental e Cotidiano": [
        // 10 Perguntas
        { id: "c1", message: "Qual gás é o principal responsável pelo Efeito Estufa no planeta Terra?", topic: "Química Ambiental", lesson: "É o gás liberado em grandes quantidades pela queima de combustíveis fósseis.", choices: [{ text: "Oxigênio ($$O_2$$)", isCorrect: false, feedback: "❌ O oxigênio é essencial para a vida, não um gás estufa." }, { text: "Dióxido de Carbono ($$CO_2$$)", isCorrect: true, feedback: "✅ Exato! O $$CO_2$$ é o maior contribuidor do aquecimento global." }, { text: "Nitrogênio ($$N_2$$)", isCorrect: false, feedback: "❌ O nitrogênio é inerte e é o gás mais abundante na atmosfera." }] },
        { id: "c2", message: "Qual é a principal causa da Chuva Ácida?", topic: "Poluição", lesson: "A formação se dá pela reação de óxidos com a água da chuva.", choices: [{ text: "Alto nível de $$CO_2$$ na atmosfera.", isCorrect: false, feedback: "❌ O $$CO_2$$ forma um ácido fraco, mas não é a principal causa da acidez grave." }, { text: "Emissão de Óxidos de Enxofre ($$SO_x$$) e Óxidos de Nitrogênio ($$NO_x$$).", isCorrect: true, feedback: "✅ Correto! Estes óxidos se transformam em ácidos sulfúrico e nítrico." }, { text: "Liberação de gases nobres.", isCorrect: false, feedback: "❌ Gases nobres são inertes e não reagem." }] },
        { id: "c3", message: "Qual o principal componente ativo do vinagre?", topic: "Química do Cotidiano", lesson: "É um ácido carboxílico simples.", choices: [{ text: "Ácido Cítrico", isCorrect: false, feedback: "❌ Ácido cítrico é encontrado em frutas cítricas (laranja, limão)." }, { text: "Ácido Acético ($$CH_3COOH$$)", isCorrect: true, feedback: "✅ Perfeito! É o responsável pelo sabor e cheiro característico do vinagre." }, { text: "Ácido Sulfúrico", isCorrect: false, feedback: "❌ O ácido sulfúrico é um ácido forte, perigoso e não usado em alimentos." }] },
        { id: "c4", message: "Qual o processo químico usado para remover íons metálicos (como o cálcio) de águas duras, tornando-a macia?", topic: "Tratamento de Água", lesson: "O cálcio e o magnésio causam dureza.", choices: [{ text: "Cloração", isCorrect: false, feedback: "❌ A cloração mata bactérias, mas não remove íons." }, { text: "Troca Iônica ou Desmineralização.", isCorrect: true, feedback: "✅ Exato! Resinas de troca iônica são usadas para 'trocar' íons Ca²⁺ e Mg²⁺ por íons Na⁺." }, { text: "Ozonização", isCorrect: false, feedback: "❌ Ozonização é usada para desinfecção (mata microorganismos)." }] },
        { id: "c5", message: "O que é um polímero?", topic: "Química de Polímeros", lesson: "Plásticos são polímeros.", choices: [{ text: "Uma molécula grande formada pela repetição de unidades menores.", isCorrect: true, feedback: "✅ Correto! As unidades menores (monômeros) se unem por polimerização." }, { text: "Uma substância com apenas dois átomos (diferentes ou iguais).", isCorrect: false, feedback: "❌ Isso é uma molécula diatômica." }, { text: "Um composto orgânico que possui um anel benzênico.", isCorrect: false, feedback: "❌ Isso é um composto aromático." }] },
        { id: "c6", message: "Qual o nome da reação em que um triglicerídeo (gordura) reage com uma base forte para produzir sabão e glicerina?", topic: "Química do Cotidiano", lesson: "É a reação de fabricação de sabão.", choices: [{ text: "Esterificação", isCorrect: false, feedback: "❌ Esterificação é ácido + álcool → éster + água." }, { text: "Saponificação", isCorrect: true, feedback: "✅ Perfeito! É a hidrólise alcalina de um éster (gordura)." }, { text: "Neutralização", isCorrect: false, feedback: "❌ Neutralização é ácido + base → sal + água (inorgânica)." }] },
        { id: "c7", message: "Qual é o principal componente do Gás Natural?", topic: "Combustíveis", lesson: "É o alcano mais simples.", choices: [{ text: "Propano ($$C_3H_8$$)", isCorrect: false, feedback: "❌ Propano é um componente do GLP (gás de cozinha)." }, { text: "Metano ($$CH_4$$)", isCorrect: true, feedback: "✅ Correto! O metano é o componente majoritário do gás natural." }, { text: "Butano ($$C_4H_{10}$$)", isCorrect: false, feedback: "❌ Butano também está no GLP." }] },
        { id: "c8", message: "Qual a função química do bicarbonato de sódio ($$NaHCO_3$$)?", topic: "Química do Cotidiano", lesson: "É usado como antiácido ou fermento.", choices: [{ text: "Ácido", isCorrect: false, feedback: "❌ É um sal, mas tem comportamento de base fraca (pH > 7)." }, { text: "Base (Sal Básico)", isCorrect: true, feedback: "✅ Correto! Em água, ele sofre hidrólise, liberando $$OH^-$$ e aumentando o pH." }, { text: "Sal Neutro", isCorrect: false, feedback: "❌ É um sal, mas não é neutro (pH ≈ 8,3)." }] },
        { id: "c9", message: "Qual o processo usado para aumentar o número de octano da gasolina, tornando-a mais eficiente?", topic: "Petroquímica", lesson: "É o processo de 'quebrar' cadeias longas em menores.", choices: [{ text: "Destilação Fracionada", isCorrect: false, feedback: "❌ A destilação separa os componentes do petróleo, mas não modifica as moléculas." }, { text: "Craqueamento (Cracking)", isCorrect: true, feedback: "✅ Exato! O craqueamento quebra cadeias longas em cadeias mais ramificadas e curtas." }, { text: "Esterificação", isCorrect: false, feedback: "❌ Esterificação é uma reação orgânica para fazer ésteres." }] },
        { id: "c10", message: "O que significa 'água potável' quimicamente falando?", topic: "Tratamento de Água", lesson: "Deve ser segura para beber.", choices: [{ text: "Água completamente pura (apenas $$H_2O$$).", isCorrect: false, feedback: "❌ Água destilada ou deionizada não é potável (falta de sais)." }, { text: "Água livre de microrganismos e contaminantes, com sais minerais adequados.", isCorrect: true, feedback: "✅ Correto! O tratamento visa a potabilidade, ou seja, ser segura para consumo humano." }, { text: "Água com pH exatamente igual a 7.", isCorrect: false, feedback: "❌ Água potável pode ter um pH entre 6 e 9." }] },
    ],
    // Conteúdo de Química com mais de 60 perguntas em 6 tópicos
    "Fundamentos Atômicos e Estrutura": [
        // 10 Perguntas
        { id: "a1", message: "Qual partícula atômica define o número atômico (Z) de um elemento?", topic: "Estrutura Atômica", lesson: "O número de **prótons** é a identidade do átomo.", choices: [{ text: "Prótons", isCorrect: true, feedback: "✅ Correto! O número de prótons (Z) define o elemento químico." }, { text: "Nêutrons", isCorrect: false, feedback: "❌ Nêutrons influenciam a massa e formam isótopos, mas não definem o elemento." }, { text: "Elétrons", isCorrect: false, feedback: "❌ Elétrons definem a carga do íon, mas não a identidade do elemento." }] },
        { id: "a2", message: "O que são isótopos?", topic: "Isótopos", lesson: "Átomos do mesmo elemento, mas com número diferente de **nêutrons** (e, portanto, massa diferente).", choices: [{ text: "Átomos com o mesmo número de nêutrons.", isCorrect: false, feedback: "❌ Seriam isótonos. Isótopos variam em nêutrons." }, { text: "Átomos com o mesmo número de prótons, mas diferente massa.", isCorrect: true, feedback: "✅ Exatamente! Ex: Carbono-12 e Carbono-14." }, { text: "Átomos com o mesmo número de massa, mas diferentes elementos.", isCorrect: false, feedback: "❌ Seriam isóbaros. Isótopos são do mesmo elemento." }] },
        { id: "a3", message: "Qual é a carga elétrica de um nêutron?", topic: "Partículas Fundamentais", lesson: "O nêutron, como o nome sugere, é **neutro**.", choices: [{ text: "Positiva (+1)", isCorrect: false, feedback: "❌ Positiva é a carga do próton." }, { text: "Negativa (-1)", isCorrect: false, feedback: "❌ Negativa é a carga do elétron." }, { text: "Nula (0)", isCorrect: true, feedback: "✅ Correto! O nêutron é eletricamente neutro." }] },
        { id: "a4", message: "Qual o nome do grupo 1 da Tabela Periódica?", topic: "Tabela Periódica", lesson: "Exceto o Hidrogênio, são metais muito reativos.", choices: [{ text: "Metais Alcalinos Terrosos", isCorrect: false, feedback: "❌ Alcalinos Terrosos é o grupo 2." }, { text: "Halogênios", isCorrect: false, feedback: "❌ Halogênios é o grupo 17." }, { text: "Metais Alcalinos", isCorrect: true, feedback: "✅ Correto! Inclui Lítio, Sódio e Potássio." }] },
        { id: "a5", message: "Qual o subnível energético que só pode comportar no máximo 6 elétrons?", topic: "Distribuição Eletrônica", lesson: "A ordem de capacidade é s=2, p=6, d=10, f=14.", choices: [{ text: "Subnível s", isCorrect: false, feedback: "❌ O subnível s comporta apenas 2 elétrons." }, { text: "Subnível p", isCorrect: true, feedback: "✅ Correto! O subnível p é dividido em três orbitais." }, { text: "Subnível d", isCorrect: false, feedback: "❌ O subnível d comporta 10 elétrons." }] },
        { id: "a6", message: "Quem propôs o modelo atômico conhecido como 'Pudim de Passas'?", topic: "Modelos Atômicos", lesson: "Este modelo propôs a ideia de que o átomo não era indivisível.", choices: [{ text: "Rutherford", isCorrect: false, feedback: "❌ Rutherford propôs o modelo planetário (núcleo e eletrosfera)." }, { text: "Dalton", isCorrect: false, feedback: "❌ Dalton propôs o modelo da bola de bilhar (indivisível)." }, { text: "Thomson", isCorrect: true, feedback: "✅ Exato! Thomson descobriu o elétron, levando ao modelo do pudim de passas." }] },
        { id: "a7", message: "Qual o período da Tabela Periódica é definido pelo número de...?", topic: "Tabela Periódica", lesson: "Períodos são as linhas horizontais.", choices: [{ text: "Nêutrons no núcleo.", isCorrect: false, feedback: "❌ O período está relacionado às camadas eletrônicas." }, { text: "Camadas eletrônicas (níveis de energia).", isCorrect: true, feedback: "✅ Correto! Ex: Elementos no 3º período têm 3 camadas (K, L, M)." }, { text: "Elétrons na camada de valência.", isCorrect: false, feedback: "❌ Este número define a família ou grupo (colunas)." }] },
        { id: "a8", message: "Qual o nome da família 18 (última coluna) da Tabela Periódica?", topic: "Tabela Periódica", lesson: "São caracterizados por serem pouco reativos.", choices: [{ text: "Calcogênios", isCorrect: false, feedback: "❌ Calcogênios é a família 16." }, { text: "Gases Nobres", isCorrect: true, feedback: "✅ Perfeito! O hélio, neônio e argônio são exemplos." }, { text: "Metais de Transição", isCorrect: false, feedback: "❌ Metais de Transição estão no bloco central (Grupos 3 a 12)." }] },
        { id: "a9", message: "O que é um cátion?", topic: "Íons", lesson: "Um íon pode ser formado pela perda ou ganho de elétrons.", choices: [{ text: "Um átomo que ganhou elétrons e tem carga negativa.", isCorrect: false, feedback: "❌ Isso é um ânion. Pense na letra 'T' de cátion como um sinal de mais." }, { text: "Um átomo que perdeu elétrons e tem carga positiva.", isCorrect: true, feedback: "✅ Isso mesmo! Cátions são íons positivos." }, { text: "Um átomo que possui um número maior de nêutrons.", isCorrect: false, feedback: "❌ Isso seria um isótopo com massa maior." }] },
        { id: "a10", message: "O que o Princípio da Incerteza de Heisenberg afirma?", topic: "Quântica", lesson: "É impossível determinar simultaneamente a posição e a velocidade de uma partícula subatômica.", choices: [{ text: "Não se pode saber o número de prótons de um elemento.", isCorrect: false, feedback: "❌ O número de prótons (Z) é bem definido." }, { text: "Não se pode determinar a posição e a velocidade de um elétron simultaneamente.", isCorrect: true, feedback: "✅ Correto! Uma medição afeta a outra, introduzindo incerteza." }, { text: "Os elétrons orbitam em trajetórias circulares bem definidas.", isCorrect: false, feedback: "❌ Isso é a falha do modelo de Bohr." }] },
        // NOVAS PERGUNTAS DE FUNDAMENTOS E ESTRUTURA
        { id: "a11", message: "O que define a **massa** de um átomo?", topic: "Estrutura Atômica", lesson: "A massa atômica é a soma de prótons e nêutrons.", choices: [{ text: "Apenas o número de prótons.", isCorrect: false, feedback: "❌ Prótons definem o elemento." }, { text: "Apenas o número de elétrons.", isCorrect: false, feedback: "❌ Elétrons têm massa desprezível." }, { text: "A soma dos prótons e nêutrons (número de massa, A).", isCorrect: true, feedback: "✅ Correto! O número de massa (A) é a soma dos nucleons." }] },
        { id: "a12", message: "Qual elemento possui a maior eletronegatividade na Tabela Periódica?", topic: "Propriedades Periódicas", lesson: "A eletronegatividade é a tendência de atrair elétrons.", choices: [{ text: "Césio (Cs)", isCorrect: false, feedback: "❌ Césio é um metal alcalino, tem baixa eletronegatividade." }, { text: "Flúor (F)", isCorrect: true, feedback: "✅ Exato! O Flúor é o mais eletronegativo." }, { text: "Oxigênio (O)", isCorrect: false, feedback: "❌ O Oxigênio é o segundo mais eletronegativo." }] },
    ],
    "Ligações Químicas e Forças Intermoleculares": [
        // 10 Perguntas
        { id: "l1", message: "Qual tipo de ligação ocorre entre um Metal e um Não-metal?", topic: "Ligações Iônicas", lesson: "Envolve a **transferência** de elétrons.", choices: [{ text: "Covalente", isCorrect: false, feedback: "❌ Covalente envolve o compartilhamento (entre não-metais)." }, { text: "Metálica", isCorrect: false, feedback: "❌ Metálica ocorre entre metais (mar de elétrons)." }, { text: "Iônica", isCorrect: true, feedback: "✅ Perfeito! Ocorre transferência e formação de íons (Ex: NaCl)." }] },
        { id: "l2", message: "A ligação Covalente ocorre pelo...?", topic: "Ligações Covalentes", lesson: "É o mecanismo primário para formar moléculas.", choices: [{ text: "Transferência de elétrons", isCorrect: false, feedback: "❌ Transferência é característica da ligação iônica." }, { text: "Compartilhamento de elétrons", isCorrect: true, feedback: "✅ Correto! Os átomos compartilham pares de elétrons para atingir a estabilidade." }, { text: "Atração entre íons opostos", isCorrect: false, feedback: "❌ Isso é a atração iônica (eletrostática)." }] },
        { id: "l3", message: "Qual a força intermolecular mais forte?", topic: "Forças Intermoleculares", lesson: "É crucial para a solubilidade de substâncias como a água.", choices: [{ text: "Dipolo induzido (Forças de London)", isCorrect: false, feedback: "❌ É a mais fraca, presente em todas as moléculas." }, { text: "Ligação de Hidrogênio", isCorrect: true, feedback: "✅ Exatamente! Ocorre quando H está ligado a N, O ou F. É a mais forte." }, { text: "Dipolo-Dipolo", isCorrect: false, feedback: "❌ É mais forte que London, mas mais fraca que a Ligação de H." }] },
        { id: "l4", message: "Qual a geometria molecular da molécula de água ($$H_2O$$)?", topic: "Geometria Molecular", lesson: "O oxigênio possui dois pares de elétrons não ligantes.", choices: [{ text: "Linear", isCorrect: false, feedback: "❌ Linear seria se não houvesse pares não ligantes no O." }, { text: "Trigonal Plana", isCorrect: false, feedback: "❌ Isso ocorre com 3 pares ligantes e 0 não ligantes." }, { text: "Angular (ou V)", isCorrect: true, feedback: "✅ Correto! Os dois pares não ligantes empurram os hidrogênios." }] },
        { id: "l5", message: "O que torna uma molécula 'apolar'?", topic: "Polaridade", lesson: "A polaridade é determinada pela geometria e pelo vetor momento dipolo resultante.", choices: [{ text: "A presença de ligações iônicas.", isCorrect: false, feedback: "❌ Compostos iônicos são sempre polares." }, { text: "O momento dipolar resultante ser zero (vetores se anulam).", isCorrect: true, feedback: "✅ Perfeito! Ex: $$CO_2$$ e $$CH_4$$." }, { text: "A geometria molecular ser angular.", isCorrect: false, feedback: "❌ Geometrias angulares (como $$H_2O$$) são geralmente polares." }] },
        { id: "l6", message: "Por que compostos iônicos geralmente têm altos pontos de fusão?", topic: "Propriedades dos Compostos", lesson: "A força de atração entre íons é muito intensa.", choices: [{ text: "Devido à fraca atração entre as moléculas (forças de London).", isCorrect: false, feedback: "❌ As atrações são muito fortes. É preciso muita energia para quebrá-las." }, { text: "Devido à forte atração eletrostática entre os íons (cátions e ânions).", isCorrect: true, feedback: "✅ Exato! O retículo cristalino é extremamente estável." }, { text: "Devido à solubilidade em água.", isCorrect: false, feedback: "❌ Solubilidade é outra propriedade, não relacionada diretamente ao alto ponto de fusão." }] },
        { id: "l7", message: "Qual é o nome do fenômeno que explica por que o gelo flutua na água líquida?", topic: "Ligação de Hidrogênio", lesson: "A água tem uma estrutura única quando sólida.", choices: [{ text: "Tensão superficial.", isCorrect: false, feedback: "❌ Tensão superficial explica a formação de gotas." }, { text: "Contração térmica.", isCorrect: false, feedback: "❌ A água se expande, ao contrário da maioria dos materiais." }, { text: "Estrutura cristalina aberta das ligações de hidrogênio.", isCorrect: true, feedback: "✅ Isso faz com que a densidade do gelo seja menor que a da água líquida." }] },
        { id: "l8", message: "O que é Eletronegatividade?", topic: "Conceitos de Ligação", lesson: "É uma propriedade periódica importante para a polaridade das ligações.", choices: [{ text: "A energia necessária para remover um elétron.", isCorrect: false, feedback: "❌ Isso é Energia de Ionização." }, { text: "A capacidade de um átomo de atrair elétrons em uma ligação.", isCorrect: true, feedback: "✅ Correto! O Flúor (F) é o elemento mais eletronegativo." }, { text: "A tendência de um átomo de ganhar um elétron.", isCorrect: false, feedback: "❌ Isso é Afinidade Eletrônica." }] },
        { id: "l9", message: "Qual é a hibridização do carbono em um alcano (apenas ligações simples)?", topic: "Hibridização", lesson: "Conta-se o número de domínios (ligações sigma + pares não ligantes).", choices: [{ text: "$$sp$$", isCorrect: false, feedback: "❌ $$sp$$ ocorre em ligações triplas." }, { text: "$$sp^2$$", isCorrect: false, feedback: "❌ $$sp^2$$ ocorre em ligações duplas." }, { text: "$$sp^3$$", isCorrect: true, feedback: "✅ Correto! O carbono forma 4 ligações sigma (simples)." }] },
        { id: "l10", message: "Qual o tipo de ligação presente no $$N_2$$?", topic: "Ligações Covalentes", lesson: "O nitrogênio precisa de três elétrons para se estabilizar.", choices: [{ text: "Ligação simples", isCorrect: false, feedback: "❌ $$N_2$$ precisa de 6 elétrons compartilhados." }, { text: "Ligação dupla", isCorrect: false, feedback: "❌ Isso seria $$O_2$$, que precisa de 4 elétrons compartilhados." }, { text: "Ligação tripla", isCorrect: true, feedback: "✅ Exato! Cada átomo de N compartilha 3 elétrons com o outro." }] },
        // NOVAS PERGUNTAS DE LIGAÇÕES E FORÇAS
        { id: "l11", message: "Qual a geometria molecular do Metano ($$CH_4$$)?", topic: "Geometria Molecular", lesson: "O carbono faz 4 ligações e não tem pares de elétrons não ligantes.", choices: [{ text: "Piramidal", isCorrect: false, feedback: "❌ Piramidal ocorre em moléculas com 3 ligantes e 1 par não ligante, como o $$NH_3$$." }, { text: "Tetraédrica", isCorrect: true, feedback: "✅ Correto! O $$CH_4$$ tem quatro domínios de elétrons ligantes que se repelem para formar a geometria tetraédrica." }, { text: "Trigonal Plana", isCorrect: false, feedback: "❌ Isso ocorre em 3 ligantes e 0 par não ligante, como o $$BF_3$$." }] },
        { id: "l12", message: "Qual o principal tipo de força intermolecular entre moléculas apolares, como o $$O_2$$?", topic: "Forças Intermoleculares", lesson: "É a força mais fraca, mas a única presente em moléculas apolares.", choices: [{ text: "Dipolo-Dipolo", isCorrect: false, feedback: "❌ Dipolo-Dipolo só ocorre em moléculas polares." }, { text: "Ligação de Hidrogênio", isCorrect: false, feedback: "❌ Ligação de H exige H ligado a N, O ou F." }, { text: "Forças de Dispersão de London (Dipolo Induzido).", isCorrect: true, feedback: "✅ Exato! Devido à flutuação momentânea de elétrons, criando dipolos temporários." }] },
    ],
    "Reações, Estequiometria e Cálculos": [
        // 10 Perguntas
        { id: "r1", message: "O que é Estequiometria?", topic: "Introdução à Estequiometria", lesson: "É a matemática da Química.", choices: [{ text: "O estudo da velocidade das reações.", isCorrect: false, feedback: "❌ Isso é Cinética Química." }, { text: "O cálculo das quantidades de reagentes e produtos em uma reação.", isCorrect: true, feedback: "✅ Correto! É essencial para prever rendimentos." }, { text: "O estudo das trocas de calor em reações.", isCorrect: false, feedback: "❌ Isso é Termoquímica." }] },
        { id: "r2", message: "Qual o coeficiente estequiométrico do $$H_2O$$ na reação: $$2H_2 + O_2 \rightarrow XH_2O$$?", topic: "Balanceamento", lesson: "O número de átomos deve ser igual antes e depois da seta.", choices: [{ text: "1", isCorrect: false, feedback: "❌ Tente balancear os átomos de Oxigênio." }, { text: "2", isCorrect: true, feedback: "✅ Isso mesmo! $$2H_2 + O_2 \rightarrow 2H_2O$$. (4 H e 2 O em cada lado)." }, { text: "3", isCorrect: false, feedback: "❌ Isso desbalancearia os átomos de Hidrogênio." }] },
        { id: "r3", message: "O que é um Reagente Limitante?", topic: "Reagente Limitante", lesson: "É o reagente que dita o fim da reação.", choices: [{ text: "O reagente que sobra no final da reação.", isCorrect: false, feedback: "❌ O que sobra é o reagente em excesso." }, { text: "O reagente que é consumido primeiro e limita a produção.", isCorrect: true, feedback: "✅ Perfeito! Ele é o 'ingrediente' que acaba." }, { text: "O produto de uma reação, com menor rendimento.", isCorrect: false, feedback: "❌ Reagentes estão no lado esquerdo da equação." }] },
        { id: "r4", message: "Na CNTP (Condições Normais de Temperatura e Pressão), qual o volume ocupado por 1 mol de qualquer gás ideal?", topic: "Volume Molar", lesson: "É um valor constante nas CNTP.", choices: [{ text: "1,0 L", isCorrect: false, feedback: "❌ 1 litro é muito pouco. Lembre-se, gás ocupa muito volume." }, { text: "22,4 L", isCorrect: true, feedback: "✅ Correto! $22,4 L/mol$." }, { text: "6,02 x 10²³ L", isCorrect: false, feedback: "❌ Este é o número de Avogadro (partículas), não o volume." }] },
        { id: "r5", message: "Qual a classificação da reação $$AB + C \rightarrow AC + B$$?", topic: "Tipos de Reações", lesson: "Apenas um elemento substitui outro no composto.", choices: [{ text: "Dupla-troca", isCorrect: false, feedback: "❌ Dupla-troca envolve a troca entre dois compostos ($$AB + CD \rightarrow AD + CB$$)." }, { text: "Síntese (Adição)", isCorrect: false, feedback: "❌ Síntese forma um único produto ($$A + B \rightarrow AB$$)." }, { text: "Simples-troca (Deslocamento)", isCorrect: true, feedback: "✅ Exato! O elemento C desloca o elemento B do composto AB." }] },
        { id: "r6", message: "O que significa 'rendimento de 100%' em uma reação química?", topic: "Rendimento", lesson: "Rendimento é a razão entre a quantidade real e a quantidade teórica.", choices: [{ text: "A reação ocorreu sem necessidade de catalisador.", isCorrect: false, feedback: "❌ Catalisadores aceleram, mas não garantem 100%." }, { text: "Toda a massa do reagente limitante foi convertida no produto.", isCorrect: true, feedback: "✅ Perfeito! É o rendimento teórico máximo." }, { text: "Os reagentes estavam na proporção estequiométrica exata.", isCorrect: false, feedback: "❌ A proporção estequiométrica garante que não há excesso, mas não o rendimento." }] },
        { id: "r7", message: "Qual a função da constante de ionização da água ($$K_w$$) a $$25°C$$?", topic: "Equilíbrio Iônico", lesson: "O $$K_w$$ é $$[H^+][OH^-]$$ e é um valor fixo.", choices: [{ text: "$$1,0 \times 10^{-7} mol^2/L^2$$", isCorrect: false, feedback: "❌ Você esqueceu de dobrar o expoente. Lembre-se que é $$[H^+]$$ vezes $$[OH^-]$$." }, { text: "$$1,0 \times 10^{-14} mol^2/L^2$$", isCorrect: true, feedback: "✅ Isso mesmo! Isso implica que, em água pura, o $$pH$$ é 7." }, { text: "$$1,0 \times 10^{-10} mol^2/L^2$$", isCorrect: false, feedback: "❌ Este valor é muito baixo para a água a $25°C$." }] },
        { id: "r8", message: "Como a velocidade de uma reação geralmente se comporta com o aumento da temperatura?", topic: "Cinética Química", lesson: "Aumentar a energia das moléculas aumenta a chance de colisão eficaz.", choices: [{ text: "Diminui, pois as moléculas têm menos tempo para reagir.", isCorrect: false, feedback: "❌ O aumento de temperatura geralmente acelera tudo." }, { text: "Aumenta, devido ao aumento da frequência e energia das colisões.", isCorrect: true, feedback: "✅ Correto! Mais energia cinética resulta em mais 'colisões eficazes'." }, { text: "Não se altera, a velocidade depende apenas do catalisador.", isCorrect: false, feedback: "❌ O catalisador altera, mas a temperatura também é um fator crucial." }] },
        { id: "r9", message: "Qual o valor do $$pH$$ de uma solução cuja concentração de íons $$H^+$$ é $$1,0 \times 10^{-3} mol/L$$?", topic: "pH e pOH", lesson: "O $$pH$$ é $$-\log[H^+]$$.", choices: [{ text: "11", isCorrect: false, feedback: "❌ 11 seria o $$pOH$$ se o $$pH$$ fosse 3. Lembre-se da relação $pH + pOH = 14$." }, { text: "3", isCorrect: true, feedback: "✅ Exato! $$pH = -\log(10^{-3}) = 3$$." }, { text: "7", isCorrect: false, feedback: "❌ 7 é o $$pH$$ neutro." }] },
        { id: "r10", message: "O que é um Eletrólito?", topic: "Soluções e Eletrólitos", lesson: "São essenciais para a condução de eletricidade em solução.", choices: [{ text: "Uma substância que não conduz eletricidade.", isCorrect: false, feedback: "❌ Eletrólitos conduzem eletricidade." }, { text: "Uma substância que forma íons quando dissolvida em água.", isCorrect: true, feedback: "✅ Correto! Esses íons livres são os responsáveis pela condução." }, { text: "Um solvente que possui alta polaridade.", isCorrect: false, feedback: "❌ O solvente é apenas o meio; o eletrólito é a substância dissolvida." }] },
        // NOVAS PERGUNTAS DE ESTEQUIOMETRIA E CÁLCULOS
        { id: "r11", message: "O que representa o 'Mol' em Química?", topic: "Conceitos de Mol", lesson: "É a unidade básica para a quantidade de substância.", choices: [{ text: "A massa de 1 litro de água.", isCorrect: false, feedback: "❌ O mol é uma contagem de partículas." }, { text: "Uma quantidade específica de $$6,02 \times 10^{23}$$ partículas.", isCorrect: true, feedback: "✅ Perfeito! É o Número de Avogadro." }, { text: "O número atômico de um elemento.", isCorrect: false, feedback: "❌ Número atômico (Z) é o número de prótons." }] },
        { id: "r12", message: "Qual a massa molar aproximada do $$H_2O$$? (Massas: H=1, O=16)", topic: "Massa Molar", lesson: "Soma das massas atômicas: $2 \times H + 1 \times O$.", choices: [{ text: "17 g/mol", isCorrect: false, feedback: "❌ Você considerou apenas um H." }, { text: "18 g/mol", isCorrect: true, feedback: "✅ Correto! $$(2 \times 1) + 16 = 18 g/mol$$. " }, { text: "32 g/mol", isCorrect: false, feedback: "❌ 32 g/mol é a massa do $$O_2$$." }] },
    ],
    "Termoquímica e Cinética": [
        // 10 Perguntas
        { id: "t1", message: "Uma reação que libera calor para o ambiente é classificada como...?", topic: "Termoquímica", lesson: "O $$ \Delta H $$ é negativo.", choices: [{ text: "Endotérmica", isCorrect: false, feedback: "❌ Endotérmica absorve calor (esfria o ambiente)." }, { text: "Exotérmica", isCorrect: true, feedback: "✅ Perfeito! A energia é liberada (Esquenta o ambiente). Ex: Combustão." }, { text: "Isotérmica", isCorrect: false, feedback: "❌ Isotérmica mantém a temperatura constante (não há troca de calor)." }] },
        { id: "t2", message: "O que representa a 'Energia de Ativação' em uma reação?", topic: "Cinética Química", lesson: "É a barreira que a reação precisa superar.", choices: [{ text: "O calor liberado pela reação.", isCorrect: false, feedback: "❌ O calor liberado é o $\Delta H$." }, { text: "A energia mínima necessária para iniciar a reação.", isCorrect: true, feedback: "✅ Exato! O catalisador age diminuindo essa barreira." }, { text: "A energia dos produtos menos a dos reagentes.", isCorrect: false, feedback: "❌ Isso é o $\Delta H$ da reação." }] },
        { id: "t3", message: "Como um catalisador afeta uma reação química?", topic: "Catalisadores", lesson: "Ele oferece um 'caminho alternativo' com menor energia.", choices: [{ text: "Aumenta o $\Delta H$ da reação.", isCorrect: false, feedback: "❌ O $\Delta H$ (termodinâmica) não é alterado pelo catalisador." }, { text: "Diminui a Energia de Ativação, acelerando a reação.", isCorrect: true, feedback: "✅ Correto! Ele aumenta a velocidade sem ser consumido." }, { text: "Aumenta a concentração dos produtos.", isCorrect: false, feedback: "❌ Não afeta o equilíbrio ou a concentração final." }] },
        { id: "t4", message: "Qual o nome da lei que afirma que o calor total de uma reação é o mesmo, independente das etapas intermediárias?", topic: "Lei de Hess", lesson: "Permite calcular o $\Delta H$ através de reações intermediárias.", choices: [{ text: "Lei de Lavoisier (Lei da Conservação da Massa).", isCorrect: false, feedback: "❌ Lavoisier trata da massa." }, { text: "Lei de Hess", isCorrect: true, feedback: "✅ Fantástico! A Termoquímica usa a Lei de Hess para calcular o $\Delta H$." }, { text: "Lei de Proust (Lei das Proporções Constantes).", isCorrect: false, feedback: "❌ Proust trata de proporções estequiométricas." }] },
        { id: "t5", message: "O que é Entropia ($$S$$)?", topic: "Termodinâmica", lesson: "É a medida da desordem de um sistema.", choices: [{ text: "A quantidade de energia livre para realizar trabalho.", isCorrect: false, feedback: "❌ Isso é a Energia Livre de Gibbs ($\Delta G$)." }, { text: "A energia térmica total de um sistema.", isCorrect: false, feedback: "❌ Isso é a Entalpia ($\Delta H$)." }, { text: "O grau de desordem ou aleatoriedade de um sistema.", isCorrect: true, feedback: "✅ Exato! O derretimento do gelo aumenta a entropia ($\Delta S > 0$)." }] },
        { id: "t6", message: "Qual fator **não** altera a velocidade de uma reação?", topic: "Cinética Química", lesson: "A velocidade depende da frequência e energia das colisões.", choices: [{ text: "Concentração dos reagentes.", isCorrect: false, feedback: "❌ Mais concentração = mais colisões = mais velocidade." }, { text: "O valor da Entalpia ($\Delta H$).", isCorrect: true, feedback: "✅ Correto! $\Delta H$ é termodinâmica (equilíbrio), não cinética (velocidade)." }, { text: "Superfície de contato dos reagentes.", isCorrect: false, feedback: "❌ Mais superfície = mais contato = mais velocidade." }] },
        { id: "t7", message: "Qual a unidade mais comum para medir a velocidade de uma reação química?", topic: "Cinética Química", lesson: "Mede-se a variação da concentração em relação ao tempo.", choices: [{ text: "Joules por Mol ($$J/mol$$).", isCorrect: false, feedback: "❌ Essa é a unidade de Entalpia ou Energia." }, { text: "Mol por Litro vezes segundo ($$mol/L\cdot s$$).", isCorrect: true, feedback: "✅ Correto! Variação de concentração em função do tempo." }, { text: "Gramas por Mol ($$g/mol$$).", isCorrect: false, feedback: "❌ Essa é a unidade de Massa Molar." }] },
        { id: "t8", message: "O que acontece com o $\Delta H$ (entalpia) se a reação for invertida?", topic: "Lei de Hess", lesson: "Inverter a reação inverte o sinal da energia.", choices: [{ text: "Permanece o mesmo.", isCorrect: false, feedback: "❌ O valor permanece, mas o sinal deve mudar." }, { text: "O sinal é invertido (de positivo para negativo ou vice-versa).", isCorrect: true, feedback: "✅ Exato! Se a ida é exotérmica, a volta é endotérmica." }, { text: "É multiplicado pelo coeficiente estequiométrico.", isCorrect: false, feedback: "❌ O valor é multiplicado se a equação for multiplicada." }] },
        { id: "t9", message: "O que a **entalpia de formação** de uma substância simples (em seu estado padrão) é sempre igual a?", topic: "Entalpia de Formação", lesson: "A formação a partir de si mesma não custa energia.", choices: [{ text: "Zero", isCorrect: true, feedback: "✅ Correto! Por definição, a entalpia de formação do estado padrão é 0 (Ex: $$O_2(g)$$, $$C(grafite)$$)." }, { text: "Um valor positivo.", isCorrect: false, feedback: "❌ Isso seria o caso de uma substância complexa formada por reação endotérmica." }, { text: "Um valor negativo.", isCorrect: false, feedback: "❌ Isso seria o caso de uma substância complexa formada por reação exotérmica." }] },
        { id: "t10", message: "Por que o carvão (sólido) queima mais rápido quando em pó?", topic: "Cinética Química", lesson: "Trata-se do contato entre as partículas.", choices: [{ text: "Aumenta a energia de ativação.", isCorrect: false, feedback: "❌ O pó não afeta a energia de ativação, mas sim a área de contato." }, { text: "Diminui o calor da reação ($\Delta H$).", isCorrect: false, feedback: "❌ $\Delta H$ é o mesmo." }, { text: "Aumenta a superfície de contato.", isCorrect: true, feedback: "✅ Exato! Mais área de contato significa mais colisões eficazes em menos tempo." }] },
        // NOVAS PERGUNTAS DE TERMOQUÍMICA E CINÉTICA
        { id: "t11", message: "Qual é a relação entre Entalpia ($\Delta H$) e uma reação **espontânea** a temperatura constante?", topic: "Termodinâmica/Espontaneidade", lesson: "A espontaneidade é determinada pela Energia Livre de Gibbs ($\Delta G = \Delta H - T\Delta S$).", choices: [{ text: "A reação precisa ser sempre exotérmica ($\Delta H < 0$).", isCorrect: false, feedback: "❌ Não necessariamente; reações endotérmicas podem ser espontâneas se a Entropia ($\Delta S$) for muito alta." }, { text: "A reação deve ter uma variação de Entropia ($\Delta S$) negativa.", isCorrect: false, feedback: "❌ Uma reação espontânea geralmente aumenta a entropia total do universo." }, { text: "É apenas um dos fatores; a Energia Livre de Gibbs ($\Delta G$) deve ser negativa.", isCorrect: true, feedback: "✅ Correto! $\Delta G < 0$ é o critério de espontaneidade." }] },
        { id: "t12", message: "Como a pressão afeta a velocidade de uma reação que envolve **gases**?", topic: "Cinética Química", lesson: "Aumentar a pressão = diminuir o volume = aumentar a concentração.", choices: [{ text: "Diminui a velocidade, pois os gases ficam mais dispersos.", isCorrect: false, feedback: "❌ A pressão aumenta a concentração e a frequência de colisão." }, { text: "Aumenta a velocidade, pois aumenta a concentração e a frequência de colisão.", isCorrect: true, feedback: "✅ Isso mesmo! Mais pressão força as moléculas a ficarem mais próximas." }, { text: "Não afeta a velocidade, apenas o equilíbrio.", isCorrect: false, feedback: "❌ Afeta a velocidade e também o equilíbrio (Princípio de Le Chatelier)." }] },
    ],
    "Eletroquímica e Eletricidade": [
        // 10 Perguntas
        { id: "e1", message: "O que acontece com o Zinco (Zn) no ânodo de uma pilha (célula galvânica)?", topic: "Pilhas e Células Galvânicas", lesson: "No ânodo (polo negativo), ocorre **oxidação**.", choices: [{ text: "Ganha elétrons e sofre redução.", isCorrect: false, feedback: "❌ O ânodo é onde ocorre a perda de elétrons." }, { text: "Perde elétrons e sofre oxidação.", isCorrect: true, feedback: "✅ Correto! $$Zn \rightarrow Zn^{2+} + 2e^-$$. A oxidação é a perda." }, { text: "É inerte e não reage.", isCorrect: false, feedback: "❌ O ânodo é sempre o eletrodo que reage ativamente na pilha." }] },
        { id: "e2", message: "Qual o nome do processo que utiliza eletricidade para forçar uma reação não espontânea a ocorrer?", topic: "Eletrólise", lesson: "É o oposto de uma pilha.", choices: [{ text: "Eletrólise", isCorrect: true, feedback: "✅ Perfeito! A eletrólise é um processo não espontâneo que exige energia elétrica (Ex: Produção de Cloro)." }, { text: "Corrosão", isCorrect: false, feedback: "❌ Corrosão é uma oxidação espontânea." }, { text: "Galvanização", isCorrect: false, feedback: "❌ Galvanização é uma aplicação da eletrólise (revestimento), não o processo em si." }] },
        { id: "e3", message: "Qual o agente oxidante em uma reação Redox?", topic: "Oxirredução (Redox)", lesson: "O agente oxidante **causa** a oxidação em outro e ele próprio se **reduz**.", choices: [{ text: "A substância que perde elétrons (sofre oxidação).", isCorrect: false, feedback: "❌ Isso é o agente redutor." }, { text: "A substância que ganha elétrons (sofre redução).", isCorrect: true, feedback: "✅ Correto! Ao ganhar elétrons, ele causa a perda (oxidação) no outro." }, { text: "O catalisador da reação.", isCorrect: false, feedback: "❌ Catalisadores aceleram, mas não definem a oxirredução." }] },
        { id: "e4", message: "Na Eletrólise, o polo positivo é chamado de...?", topic: "Eletrólise vs Pilhas", lesson: "O polo positivo (ânodo) atrai os ânions.", choices: [{ text: "Cátodo, onde ocorre a oxidação.", isCorrect: false, feedback: "❌ Cátodo atrai cátions (negativo) e ocorre redução." }, { text: "Ânodo, onde ocorre a redução.", isCorrect: false, feedback: "❌ No ânodo ocorre a oxidação." }, { text: "Ânodo, onde ocorre a oxidação.", isCorrect: true, feedback: "✅ Exato! Os ânions (negativos) são oxidados no ânodo (positivo)." }] },
        { id: "e5", message: "O que o potencial de redução ($$E^0$$) mede?", topic: "Potenciais Padrão", lesson: "Define se uma reação será espontânea ($\Delta E > 0$).", choices: [{ text: "A tendência de uma espécie em perder elétrons.", isCorrect: false, feedback: "❌ Isso seria o potencial de oxidação." }, { text: "A tendência de uma espécie em ganhar elétrons (sofrer redução).", isCorrect: true, feedback: "✅ Correto! Quanto maior o $$E^0$$, maior a tendência de redução." }, { text: "A energia de ativação da reação.", isCorrect: false, feedback: "❌ O potencial de redução é um conceito eletroquímico/termodinâmico." }] },
        { id: "e6", message: "Qual a função primária da Ponte Salina em uma célula galvânica?", topic: "Pilha", lesson: "É crucial para manter a neutralidade de carga.", choices: [{ text: "Conduzir os elétrons entre o ânodo e o cátodo.", isCorrect: false, feedback: "❌ Os elétrons fluem pelo fio externo." }, { text: "Manter a neutralidade elétrica das soluções.", isCorrect: true, feedback: "✅ Perfeito! Permite o fluxo de íons e evita o acúmulo de carga nos beckers." }, { text: "Separar os dois eletrodos.", isCorrect: false, feedback: "❌ O fio e o líquido já os separam, a ponte tem uma função iônica." }] },
        { id: "e7", message: "O que o número de Oxidação (Nox) do Oxigênio é tipicamente na maioria dos seus compostos?", topic: "Número de Oxidação", lesson: "O Oxigênio é o segundo elemento mais eletronegativo.", choices: [{ text: "+2", isCorrect: false, feedback: "❌ +2 só ocorre no $$OF_2$$." }, { text: "-2", isCorrect: true, feedback: "✅ Correto! Em peróxidos ($$H_2O_2$$), é -1." }, { text: "-1", isCorrect: false, feedback: "❌ -1 é o Nox em peróxidos." }] },
        { id: "e8", message: "O que um potencial de célula positivo ($\Delta E > 0 $) indica?", topic: "Espontaneidade", lesson: "O potencial total é $$E^0_{red} + E^0_{ox}$$.", choices: [{ text: "A reação é não espontânea.", isCorrect: false, feedback: "❌ Não espontânea tem $\Delta E < 0$ (eletrolítica)." }, { text: "A reação é espontânea (como em uma pilha).", isCorrect: true, feedback: "✅ Exato! Pilhas (células galvânicas) têm potencial positivo." }, { text: "A reação não ocorre.", isCorrect: false, feedback: "❌ Isso indicaria $\Delta E = 0$ ou $\Delta E < 0$." }] },
        { id: "e9", message: "O que ocorre no Cátodo em **qualquer** célula eletroquímica (Pilha ou Eletrólise)?", topic: "Terminologia", lesson: "Redução atrai Cátions.", choices: [{ text: "Oxidação", isCorrect: false, feedback: "❌ Oxidação ocorre no ânodo." }, { text: "Redução", isCorrect: true, feedback: "✅ Correto! A regra 'CROA': Cátodo Redução, Ânodo Oxidação." }, { text: "Oxirredução", isCorrect: false, feedback: "❌ Oxirredução é o processo completo." }] },
        { id: "e10", message: "Qual é a principal aplicação da Eletrólise?", topic: "Aplicações", lesson: "A Eletrólise é usada para obter metais puros e revestir objetos.", choices: [{ text: "Produção de energia elétrica.", isCorrect: false, feedback: "❌ Isso é feito por pilhas/baterias." }, { text: "Galvanoplastia (revestimento) e obtenção de substâncias puras.", isCorrect: true, feedback: "✅ Perfeito! O níquelamento e a produção de alumínio são exemplos." }, { text: "Aceleração de reações espontâneas.", isCorrect: false, feedback: "❌ A Eletrólise é para reações não espontâneas." }] },
        // NOVAS PERGUNTAS DE ELETROQUÍMICA
        { id: "e11", message: "Qual o Nox (Número de Oxidação) do Cromo (Cr) no $$K_2Cr_2O_7$$? (K=+1, O=-2)", topic: "Número de Oxidação", lesson: "A soma dos Nox deve ser zero. $$(2 \times K) + (2 \times Cr) + (7 \times O) = 0$$", choices: [{ text: "+3", isCorrect: false, feedback: "❌ $(2\times 1) + (2\times 3) + (7\times -2) = 2+6-14 = -6$. Incorreto." }, { text: "+6", isCorrect: true, feedback: "✅ Exato! $$(2 \times 1) + (2 \times 6) + (7 \times -2) = 2 + 12 - 14 = 0$$. " }, { text: "+7", isCorrect: false, feedback: "❌ Seria +7 se fosse só um Cr." }] },
        { id: "e12", message: "Como a oxidação se manifesta em termos de elétrons e Nox?", topic: "Oxirredução (Redox)", lesson: "A oxidação é a perda (L) de elétrons (e) e o aumento do Nox.", choices: [{ text: "Ganho de elétrons e diminuição do Nox.", isCorrect: false, feedback: "❌ Isso é redução." }, { text: "Perda de elétrons e aumento do Nox.", isCorrect: true, feedback: "✅ Correto! O Nox se torna mais positivo ou menos negativo." }, { text: "Não há mudança no Nox, apenas no número de massa.", isCorrect: false, feedback: "❌ A mudança no Nox é o cerne da oxidação." }] },
    ],
    "Funções Químicas e Soluções": [
        // 10 Perguntas (NOVO TÓPICO - 60+ perguntas)
        { id: "f1", message: "Qual o nome da função química de um composto que em água produz o íon $$OH^-$$ (hidroxila)?", topic: "Funções Inorgânicas", lesson: "São as bases (Arrhenius).", choices: [{ text: "Ácido", isCorrect: false, feedback: "❌ Ácidos liberam $$H^+$$." }, { text: "Base (Hidróxido)", isCorrect: true, feedback: "✅ Perfeito! Ex: Hidróxido de Sódio ($$NaOH$$)." }, { text: "Sal", isCorrect: false, feedback: "❌ Sais não liberam apenas $$OH^-$$ ou $$H^+$$." }] },
        { id: "f2", message: "Qual a definição de Concentração Comum ($$C$$) em soluções?", topic: "Concentração", lesson: "É a razão entre a massa do soluto e o volume da solução.", choices: [{ text: "Mols do soluto por litro de solução.", isCorrect: false, feedback: "❌ Isso é Molaridade." }, { text: "Massa do soluto por massa da solução.", isCorrect: false, feedback: "❌ Isso é Título ou Porcentagem em Massa." }, { text: "Massa do soluto por volume da solução ($$g/L$$).", isCorrect: true, feedback: "✅ Correto! Unidade padrão: gramas por litro." }] },
        { id: "f3", message: "Como se classifica um ácido que possui apenas um hidrogênio ionizável (Ex: $$HCl$$)?", topic: "Ácidos", lesson: "O número de $$H^+$$ liberados define a classificação.", choices: [{ text: "Diácido", isCorrect: false, feedback: "❌ Diácidos têm 2 $$H$$ ionizáveis." }, { text: "Monoácido", isCorrect: true, feedback: "✅ Exato! $$HCl$$ é um monoácido." }, { text: "Triácido", isCorrect: false, feedback: "❌ Triácidos têm 3 $$H$$ ionizáveis." }] },
        { id: "f4", message: "O que é Molaridade (Concentração em mol/L)?", topic: "Concentração", lesson: "É a quantidade de matéria (mols) em um dado volume.", choices: [{ text: "Massa do soluto em $100 g$ de solvente.", isCorrect: false, feedback: "❌ É mol/L." }, { text: "Número de mols do soluto por litro de solução.", isCorrect: true, feedback: "✅ Perfeito! É a forma mais utilizada para cálculos estequiométricos em soluções." }, { text: "Massa do soluto em litros de solução.", isCorrect: false, feedback: "❌ Isso é concentração comum." }] },
        { id: "f5", message: "Qual o produto de uma reação de neutralização total entre um ácido e uma base?", topic: "Reações Inorgânicas", lesson: "Ácido + Base $\rightarrow$ Sal + Água.", choices: [{ text: "Gás e Água.", isCorrect: false, feedback: "❌ Gás é o produto de reações de simples-troca de metais com ácidos." }, { text: "Sal e Água.", isCorrect: true, feedback: "✅ Correto! Ex: $$HCl + NaOH \rightarrow NaCl + H_2O$$. " }, { text: "Óxido e Água.", isCorrect: false, feedback: "❌ Óxidos são formados geralmente pela reação com $$O_2$$." }] },
        { id: "f6", message: "Na classificação dos óxidos, o $$CO_2$$ (dióxido de carbono) é um óxido...?", topic: "Óxidos", lesson: "Óxidos que reagem com água para formar ácido são ácidos.", choices: [{ text: "Básico", isCorrect: false, feedback: "❌ Óxidos básicos são formados por metais (Ex: $$Na_2O$$)." }, { text: "Ácido (ou Anidrido)", isCorrect: true, feedback: "✅ Exato! Reage com água para formar $$H_2CO_3$$." }, { text: "Neutro", isCorrect: false, feedback: "❌ Óxidos neutros não reagem nem com água, nem com ácidos/bases (Ex: $$CO$$)." }] },
        { id: "f7", message: "O que é uma Solução Saturada?", topic: "Soluções", lesson: "Atingiu o limite de solubilidade.", choices: [{ text: "Uma solução com a menor quantidade de soluto possível.", isCorrect: false, feedback: "❌ É uma solução insaturada (diluída)." }, { text: "Uma solução que contém a quantidade máxima de soluto dissolvido em uma dada temperatura.", isCorrect: true, feedback: "✅ Perfeito! Qualquer soluto extra não irá se dissolver." }, { text: "Uma solução onde o soluto se dissolve apenas com aquecimento.", isCorrect: false, feedback: "❌ Isso é uma solução supersaturada." }] },
        { id: "f8", message: "Em uma Solução, o componente que está em maior quantidade e dissolve o outro é o...?", topic: "Soluções", lesson: "O solvente é o meio.", choices: [{ text: "Soluto", isCorrect: false, feedback: "❌ O soluto é a substância dissolvida (geralmente em menor quantidade)." }, { text: "Solvente", isCorrect: true, feedback: "✅ Correto! Na maioria das vezes, é a água (solvente universal)." }, { text: "Eletrólito", isCorrect: false, feedback: "❌ Eletrólito é o tipo de soluto que conduz eletricidade." }] },
        { id: "f9", message: "A reação $$SO_3 + H_2O \rightarrow H_2SO_4$$ (Ácido Sulfúrico) é um exemplo de formação de qual função?", topic: "Reações de Óxidos", lesson: "O anidrido sulfúrico reage com água.", choices: [{ text: "Base", isCorrect: false, feedback: "❌ Bases se formam de óxidos básicos com água (Ex: $$Na_2O + H_2O$$)." }, { text: "Sal", isCorrect: false, feedback: "❌ Sais se formam de ácidos e bases." }, { text: "Ácido", isCorrect: true, feedback: "✅ Exato! $$SO_3$$ é um óxido ácido (anidrido)." }] },
        { id: "f10", message: "Segundo Arrhenius, o que é uma Base?", topic: "Teorias Ácido-Base", lesson: "Foco nos íons em solução aquosa.", choices: [{ text: "Doa um próton ($$H^+$$) em solução.", isCorrect: false, feedback: "❌ Isso é um Ácido de Brønsted-Lowry." }, { text: "Libera $$OH^-$$ (hidroxila) em solução aquosa.", isCorrect: true, feedback: "✅ Correto! O conceito de Arrhenius é limitado à água." }, { text: "Aceita um par de elétrons.", isCorrect: false, feedback: "❌ Isso é um Ácido de Lewis." }] },
        // NOVAS PERGUNTAS DE FUNÇÕES E SOLUÇÕES
        { id: "f11", message: "O que é 'diluição' de uma solução?", topic: "Diluição", lesson: "Diluir é diminuir a concentração.", choices: [{ text: "Adição de mais soluto.", isCorrect: false, feedback: "❌ Adicionar soluto aumenta a concentração." }, { text: "Adição de mais solvente.", isCorrect: true, feedback: "✅ Perfeito! Aumentar o solvente diminui a concentração do soluto." }, { text: "Aumento da temperatura para dissolver mais soluto.", isCorrect: false, feedback: "❌ Isso seria supersaturação ou dissolução em excesso." }] },
        { id: "f12", message: "Qual o nome do Sal formado na reação de $$HBr$$ (ácido bromídrico) com $$KOH$$ (hidróxido de potássio)?", topic: "Sais", lesson: "O H do ácido combina com o OH da base para formar água, e o restante forma o Sal.", choices: [{ text: "Brometo de Potássio ($$KBr$$)", isCorrect: true, feedback: "✅ Exato! $$HBr + KOH \rightarrow KBr + H_2O$$. " }, { text: "Bromato de Potássio ($$KBrO_3$$)", isCorrect: false, feedback: "❌ O ânion bromato viria do ácido brômico." }, { text: "Hidróxido de Bromo ($$BrOH$$)", isCorrect: false, feedback: "❌ Não se forma um hidróxido, mas sim um Sal." }] },
    ],
    "Química Orgânica I (Fundamentos)": [
        // 10 Perguntas (NOVO TÓPICO - 60+ perguntas)
        { id: "o1", message: "Qual a principal característica do átomo de Carbono que permite a formação de milhões de compostos orgânicos?", topic: "Carbono e Ligações", lesson: "O carbono é tetravalente e forma cadeias.", choices: [{ text: "Ser eletricamente neutro.", isCorrect: false, feedback: "❌ Muitos átomos são neutros." }, { text: "Sua tetravalência e a capacidade de formar longas cadeias.", isCorrect: true, feedback: "✅ Perfeito! O Carbono forma quatro ligações e se liga a si mesmo em longas cadeias (Cadeiação)." }, { text: "Ser o átomo mais leve da Tabela Periódica.", isCorrect: false, feedback: "❌ O mais leve é o Hidrogênio." }] },
        { id: "o2", message: "Qual a função orgânica caracterizada pelo grupo funcional $$–OH$$ ligado a um carbono saturado ($$sp^3$$)?", topic: "Funções Oxigenadas", lesson: "São compostos com hidroxila.", choices: [{ text: "Éter", isCorrect: false, feedback: "❌ Éter tem O entre dois carbonos (R-O-R')." }, { text: "Álcool", isCorrect: true, feedback: "✅ Correto! Ex: Etanol ($$CH_3CH_2OH$$)." }, { text: "Fenol", isCorrect: false, feedback: "❌ Fenol tem $$–OH$$ ligado a um anel benzênico." }] },
        { id: "o3", message: "O que é Isomeria?", topic: "Isomeria", lesson: "Compostos com a mesma fórmula molecular, mas estruturas diferentes.", choices: [{ text: "Compostos com diferente fórmula molecular e mesma função.", isCorrect: false, feedback: "❌ São compostos homólogos." }, { text: "Compostos com a mesma fórmula molecular, mas diferentes arranjos estruturais.", isCorrect: true, feedback: "✅ Exato! Ex: Etanol e Dimetiléter (Isomeria Plana de Função)." }, { text: "Compostos que possuem apenas ligações simples.", isCorrect: false, feedback: "❌ Isso define um alcano." }] },
        { id: "o4", message: "Qual o nome do hidrocarboneto com 4 carbonos e apenas ligações simples?", topic: "Nomenclatura (Alcanos)", lesson: "Prefixo 4 = But-. Sufixo simples = -ano.", choices: [{ text: "Propeno", isCorrect: false, feedback: "❌ Propeno tem 3 carbonos e uma ligação dupla." }, { text: "Butano", isCorrect: true, feedback: "✅ Correto! Fórmula: $$C_4H_{10}$$." }, { text: "Butino", isCorrect: false, feedback: "❌ Butino tem 4 carbonos e uma ligação tripla." }] },
        { id: "o5", message: "Qual tipo de cadeia é classificada como 'saturada'?", topic: "Cadeias Carbônicas", lesson: "A saturação se refere aos tipos de ligações entre carbonos.", choices: [{ text: "Cadeia que possui pelo menos uma ligação dupla ou tripla.", isCorrect: false, feedback: "❌ São cadeias insaturadas." }, { text: "Cadeia que possui apenas ligações simples (sigma).", isCorrect: true, feedback: "✅ Perfeito! Não há duplas ou triplas ligações entre os carbonos." }, { text: "Cadeia que é aberta (acíclica).", isCorrect: false, feedback: "❌ Uma cadeia aberta pode ser saturada ou insaturada." }] },
        { id: "o6", message: "O que são Hidrocarbonetos?", topic: "Classificação", lesson: "Como o nome sugere, só contém dois elementos.", choices: [{ text: "Compostos formados por Carbono, Hidrogênio e Oxigênio.", isCorrect: false, feedback: "❌ Isso inclui álcoois, éteres e ésteres." }, { text: "Compostos formados **apenas** por Carbono e Hidrogênio.", isCorrect: true, feedback: "✅ Correto! Ex: Alcenos, Alcanos e Aromáticos." }, { text: "Compostos formados por Carbono e um Halogênio.", isCorrect: false, feedback: "❌ São Haletos Orgânicos." }] },
        { id: "o7", message: "Qual a função orgânica do Acetona ($$CH_3COCH_3$$)?", topic: "Funções Oxigenadas", lesson: "O grupo funcional é a Carbonila ($$-C=O$$) entre dois carbonos.", choices: [{ text: "Aldeído", isCorrect: false, feedback: "❌ Aldeídos têm a Carbonila na ponta da cadeia (R-CHO)." }, { text: "Cetona", isCorrect: true, feedback: "✅ Exato! A carbonila está em carbono secundário." }, { text: "Ácido Carboxílico", isCorrect: false, feedback: "❌ O ácido tem o grupo Carboxila ($$-COOH$$)." }] },
        { id: "o8", message: "O que caracteriza um Carbono Quaternário?", topic: "Classificação de Carbonos", lesson: "O carbono é classificado pelo número de outros carbonos a que está ligado.", choices: [{ text: "Está ligado a apenas 1 outro átomo de Carbono.", isCorrect: false, feedback: "❌ É um Carbono Primário." }, { text: "Está ligado a 4 outros átomos de Carbono.", isCorrect: true, feedback: "✅ Correto! Ele está no 'centro' de 4 cadeias." }, { text: "Está ligado a 3 outros átomos de Carbono.", isCorrect: false, feedback: "❌ É um Carbono Terciário." }] },
        { id: "o9", message: "Qual a fórmula geral dos Alcenos?", topic: "Fórmulas Gerais", lesson: "Alcenos são hidrocarbonetos com uma ligação dupla ($$C=C$$).", choices: [{ text: "$$C_nH_{2n+2}$$", isCorrect: false, feedback: "❌ Essa é a fórmula dos Alcanos (saturados)." }, { text: "$$C_nH_{2n}$$", isCorrect: true, feedback: "✅ Perfeito! A ligação dupla remove dois hidrogênios da fórmula do alcano." }, { text: "$$C_nH_{2n-2}$$", isCorrect: false, feedback: "❌ Essa é a fórmula dos Alcinos (ligação tripla)." }] },
        { id: "o10", message: "Qual é o nome do ciclo de 6 carbonos com 3 duplas ligações alternadas (ressonantes)?", topic: "Aromáticos", lesson: "É a molécula fundamental de todos os compostos aromáticos.", choices: [{ text: "Ciclohexano", isCorrect: false, feedback: "❌ Ciclohexano é saturado." }, { text: "Cicloexeno", isCorrect: false, feedback: "❌ Cicloexeno tem apenas uma dupla." }, { text: "Benzeno", isCorrect: true, feedback: "✅ Exato! O Benzeno é o anel aromático mais simples." }] },
        // NOVAS PERGUNTAS DE ORGÂNICA
        { id: "o11", message: "Qual a função do grupo funcional $$–COOH$$?", topic: "Funções Oxigenadas", lesson: "É um grupo carboxila.", choices: [{ text: "Éster", isCorrect: false, feedback: "❌ Éster é R-COO-R'." }, { text: "Aldeído", isCorrect: false, feedback: "❌ Aldeído é R-CHO." }, { text: "Ácido Carboxílico", isCorrect: true, feedback: "✅ Correto! É o grupo funcional dos ácidos orgânicos." }] },
        { id: "o12", message: "Na Isomeria de Posição, o que muda entre os isômeros?", topic: "Isomeria Plana", lesson: "Fórmulas iguais, mas a posição de um grupo ou insaturação muda.", choices: [{ text: "A função química do composto.", isCorrect: false, feedback: "❌ Isso é Isomeria de Função." }, { text: "A posição de uma ramificação, insaturação ou grupo funcional.", isCorrect: true, feedback: "✅ Perfeito! Ex: But-1-eno e But-2-eno." }, { text: "O tipo de cadeia (aberta ou fechada).", isCorrect: false, feedback: "❌ Isso é Isomeria de Cadeia." }] },
    ],
};
// === FIM DA EXPANSÃO DO CONTEÚDO (60 PERGUNTAS) ===


function checkAchievements(isCorrect, topic) {
    // Implementação da checagem de conquistas
    if (isCorrect && !studentMemory.achievements.has("first_correct_answer")) {
        unlockAchievement("first_correct_answer");
    }

    if (studentMemory.streak >= 5 && !studentMemory.achievements.has("5_streak")) {
        unlockAchievement("5_streak");
    }

    if (studentMemory.streak >= 10 && !studentMemory.achievements.has("10_streak")) {
        unlockAchievement("10_streak");
    }
    
    // Simplificado para verificar se o tópico atual foi completado
    if (studentMemory.topics[topic] && studentMemory.topics[topic].completed && !studentMemory.achievements.has(`expert_in_${topic.replace(/\s/g, '_').toLowerCase()}`)) {
        const achievementKey = `expert_in_${topic.replace(/\s/g, '_').toLowerCase()}`;
        achievements[achievementKey] = { name: `Mestre em ${topic}`, description: `Complete o tópico ${topic}.`, icon: "🧪" };
        unlockAchievement(achievementKey);
    }

    const topicsStudiedCount = Object.keys(studentMemory.topics).filter(t => studentMemory.topics[t] && studentMemory.topics[t].totalCount > 0).length;
    const allTopicsCount = Object.keys(allQuestions).length;
    if (topicsStudiedCount === allTopicsCount && !studentMemory.achievements.has("all_topics_unlocked")) {
        unlockAchievement("all_topics_unlocked");
    }

    if (studentMemory.level >= 5 && !studentMemory.achievements.has("level_5")) {
        unlockAchievement("level_5");
    }

    saveState();
}

function unlockAchievement(achievementKey) {
    if (studentMemory.achievements.has(achievementKey)) return;
    
    studentMemory.achievements.add(achievementKey);
    const achievement = achievements[achievementKey];
    showNotification(`🏆 Conquista desbloqueada: ${achievement.icon} ${achievement.name}!`, 'success');
}

function scheduleReview(question, wasCorrect) {
    const nextReviewTime = Date.now() + (wasCorrect ? 86400000 : 3600000); 
    
    studentMemory.reviewQueue = studentMemory.reviewQueue.filter(item => item.id !== question.id);
    
    studentMemory.reviewQueue.push({
        id: question.id,
        topic: question.topic,
        question: question.message,
        due: nextReviewTime,
        correctCount: wasCorrect ? 1 : 0,
        totalAttempts: 1
    });
    saveState();
}

function handleUserChoice(choice) {
    const currentQuestion = studentMemory.currentQuestionData;

    if (currentQuestion) {
        
        displayMessage(choice.text, "Você");

        const isCorrect = choice.isCorrect;
        const feedback = choice.feedback;
        const topic = studentMemory.currentStage;

        
        addXP(isCorrect ? 15 : 5); 
        
        
        if (!studentMemory.topics[topic]) {
            studentMemory.topics[topic] = { completed: false, correctCount: 0, totalCount: 0, lastQuestionIndex: -1 };
        }
        studentMemory.topics[topic].totalCount++;
        if (isCorrect) {
            studentMemory.topics[topic].correctCount++;
            studentMemory.streak = studentMemory.streak + 1;
            studentMemory.answers.push({ isCorrect: true }); // Adicionado para cálculo de score no perfil
        } else {
            studentMemory.streak = 0;
            studentMemory.answers.push({ isCorrect: false }); // Adicionado para cálculo de score no perfil
        }

        checkAchievements(isCorrect, topic);
        scheduleReview(currentQuestion, isCorrect);

        studentMemory.history.push({
            question: currentQuestion.message.substring(0, 50) + "...",
            chosen: choice.text,
            correct: isCorrect,
            timestamp: Date.now()
        });
        
        
        let professorResponse = "";
        if (isCorrect) {
            professorResponse = `**Excelente!** Você acertou. **Justificativa:** ${feedback}`;
        } else {
            professorResponse = `**Quase lá!** A resposta está incorreta. ${feedback} \n\n**O foco aqui é:** ${currentQuestion.lesson}`;
        }

        displayMessage(professorResponse, "QuimicAI");

        choicesArea.innerHTML = "";
        hintButton.disabled = true;
        skipButton.disabled = true;

        updateTopicProgress(topic);
        saveState();

        setTimeout(() => {
            if (!isCorrect) {
                displayMessage(`🤔 Vamos fixar: Lembre-se que o conceito principal era: **${currentQuestion.lesson}**`, "QuimicAI");
            }
            setTimeout(askNextQuestion, 2000);
        }, 1000);

    } else if (choice.topic) {
        
        displayMessage(choice.text, "Você");
        studentMemory.currentStage = choice.text; 
        
        if (!studentMemory.topics[choice.text]) {
            studentMemory.topics[choice.text] = {
                 completed: false,
                 correctCount: 0,
                 totalCount: 0,
                 lastQuestionIndex: -1
             };
        }
        
        displayMessage(`🔹 Iniciando o tópico **${choice.text}**. Vamos para a **${studentMemory.topics[choice.text].lastQuestionIndex + 2}ª** questão de um total de **${allQuestions[choice.text].length}**.`, "QuimicAI");
        
        updateTopicProgress(choice.text);
        saveState();
        setTimeout(askNextQuestion, 1500);
    }
}

function updateTopicProgress(topic) {
    if (!studentMemory.topics[topic] || !allQuestions[topic]) return; 
    
    const questionsInTopic = allQuestions[topic].length;
    const answeredCount = studentMemory.topics[topic].lastQuestionIndex + 1; 
    
    // Garante que o progresso não passe de 100%
    const progress = Math.min(100, (answeredCount / questionsInTopic) * 100);
    
    progressBar.style.width = `${progress}%`;
    progressBar.title = `${answeredCount}/${questionsInTopic} (${progress.toFixed(0)}%)`;

    updateProfileStats();
}

function askNextQuestion() {
    const stage = studentMemory.currentStage;
    const questionsInStage = allQuestions[stage];
    
    if (!questionsInStage) return;

    const currentTopicData = studentMemory.topics[stage];
    const nextIndex = currentTopicData.lastQuestionIndex + 1;
    let nextQuestion = null;

    if (nextIndex < questionsInStage.length) {
        
        nextQuestion = questionsInStage[nextIndex];
        
        studentMemory.currentQuestionData = nextQuestion;
        currentTopicData.lastQuestionIndex = nextIndex; 
        
        displayMessage(`**Tópico: ${stage}**<br>**Lição:** ${nextQuestion.topic}<br><br>${nextQuestion.message}`, "QuimicAI");
        showChoices(nextQuestion.choices);
    } else {
        endQuiz();
    }
}

function endQuiz() {
    studentMemory.currentQuestionData = null;
    studentMemory.topics[studentMemory.currentStage].completed = true;
    
    checkAchievements(true, studentMemory.currentStage);
    
    const total = studentMemory.topics[studentMemory.currentStage].totalCount;
    const correct = studentMemory.topics[studentMemory.currentStage].correctCount;
    const score = total > 0 ? (correct / total) * 100 : 0;
    
    displayMessage(`🎉 **Parabéns!** O tópico **${studentMemory.currentStage}** foi concluído. Seu desempenho foi de **${correct} acertos em ${total}** (${score.toFixed(2)}%). Streak final: ${studentMemory.streak}`, "QuimicAI");
    
    choicesArea.innerHTML = "";
    showTopicChoices();
    updateTopicProgress(studentMemory.currentStage);
    saveState();
}

function restartQuiz() {
    if (!confirm("Tem certeza que deseja REINICIAR o QuimicAI? Todo o seu progresso, XP e conquistas serão apagados.")) return;

    conversationDisplay.innerHTML = "";
    choicesArea.innerHTML = "";
    localStorage.removeItem('quimicai_state'); 
    Object.assign(studentMemory, { 
        answers: [],
        preferences: { theme: 'dark', hintsEnabled: true, accentColor: '#00a183' },
        topics: {},
        askedQuestions: new Set(),
        currentQuestionData: null,
        currentStage: null,
        streak: 0,
        history: [],
        achievements: new Set(),
        xp: 0,
        level: 1,
        reviewQueue: [],
    });
    
    updateProgressBar(0);
    loadPreferences(); 
    displayMessage("👋 Olá! Sou o **QuimicAI 3.0**, seu tutor avançado de Química. Para começar, selecione um tópico.", "QuimicAI");
    showTopicChoices();
    showNotification("Progresso completamente resetado.", 'info');
}

function showTopicChoices() {
    const topics = Object.keys(allQuestions);
    const topicChoices = topics.map(topic => ({ text: topic, topic }));
    choicesArea.innerHTML = "";
    displayMessage("Escolha um **Tópico** para iniciar ou continuar seu estudo:", "QuimicAI"); 
    
    topicChoices.forEach(choice => {
        const btn = document.createElement("button");
        btn.classList.add("choice-button");
        
        const topicData = studentMemory.topics[choice.text];
        const totalQuestions = allQuestions[choice.text].length;
        let indicator = '';
        
        if (topicData) {
            const answeredCount = topicData.lastQuestionIndex + 1;
            const completionPercent = (answeredCount / totalQuestions) * 100;
            const progress = topicData.totalCount > 0 ? (topicData.correctCount / topicData.totalCount) * 100 : 0;
            
            if (topicData.completed) {
                 indicator = ` ✅ (Concluído: ${progress.toFixed(0)}% Acerto)`;
            } else if (answeredCount > 0) {
                 indicator = ` 🔄 (Progresso: ${completionPercent.toFixed(0)}%)`;
            }
        } else {
             indicator = ` (Total: ${totalQuestions} Q.)`;
        }

        btn.innerHTML = `**${choice.text}** ${indicator}`;
        btn.addEventListener("click", () => handleUserChoice(choice));
        choicesArea.appendChild(btn);
    });
    
    hintButton.disabled = true;
    skipButton.disabled = true;
}

// === Funções de Persistência e Configurações ===

function saveState() {
    const stateToSave = {
        ...studentMemory,
        askedQuestions: Array.from(studentMemory.askedQuestions),
        achievements: Array.from(studentMemory.achievements),
    };
    localStorage.setItem('quimicai_state', JSON.stringify(stateToSave));
}

function loadState() {
    const savedState = localStorage.getItem('quimicai_state');
    if (savedState) {
        const parsedState = JSON.parse(savedState);
        
        Object.assign(studentMemory, parsedState);

        studentMemory.askedQuestions = new Set(parsedState.askedQuestions || []);
        studentMemory.achievements = new Set(parsedState.achievements || []);
        
        // Garante que o campo lastQuestionIndex exista nos tópicos antigos
        Object.keys(studentMemory.topics).forEach(topic => {
            if (studentMemory.topics[topic].lastQuestionIndex === undefined) {
                studentMemory.topics[topic].lastQuestionIndex = -1;
            }
        });

        return true;
    }
    return false;
}

function loadPreferences() {
    
    if (studentMemory.preferences.theme === 'light') {
        document.body.classList.add('light');
    } else {
        document.body.classList.remove('light');
    }
    
    
    document.documentElement.style.setProperty('--accent-color', studentMemory.preferences.accentColor);
    document.documentElement.style.setProperty('--accent-color-hover', studentMemory.preferences.accentColor); 
}

function showTab(tabToShow) {
    const tabs = [topicTab, profileTab, configTab, helpTab, achievementsTab, reviewTab, toolsTab];
    tabs.forEach(tab => tab.classList.toggle("active", tab === tabToShow));
}

function setActiveButton(button) {
    sidebarButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
}

function updateProfileStats() {
    
    const total = studentMemory.answers.length;
    const correct = studentMemory.answers.filter(a => a.isCorrect).length;
    const score = total > 0 ? (correct / total) * 100 : 0;
    
    const xp_next_level = levelThresholds[studentMemory.level - 1] || "Máximo";
    const xp_progress = xp_next_level === "Máximo" ? 100 : (studentMemory.xp / xp_next_level) * 100;
    
    
    profileContent.innerHTML = `
        <h2>👤 Seu Perfil: Nível ${studentMemory.level}</h2>
        <div class="profile-avatar">👨‍🎓</div>
        <p><strong>XP Total:</strong> ${studentMemory.xp} / ${xp_next_level} (Próximo)</p>
        <div class="progress-bar-container" title="Progresso para o próximo nível">
            <div class="progress-bar" style="width:${xp_progress}%"></div>
        </div>
        <ul>
            <li><strong>Taxa de Acerto Geral:</strong> ${score.toFixed(2)}%</li>
            <li><strong>Streak Atual:</strong> ${studentMemory.streak}</li>
            <li><strong>Tópicos Estudados:</strong> ${Object.keys(studentMemory.topics).filter(t => studentMemory.topics[t] && studentMemory.topics[t].totalCount > 0).length}</li>
            <li><strong>Conquistas Desbloqueadas:</strong> ${studentMemory.achievements.size}</li>
        </ul>
        <h3>Histórico Recente:</h3>
        <ul>${studentMemory.history.slice(-5).reverse().map(h => `
            <li>
                <strong>${h.correct ? "✅" : "❌"} ${new Date(h.timestamp).toLocaleTimeString()}:</strong> 
                ${h.question.substring(0, 50)}...
            </li>`).join('')}
        </ul>
    `;
}

function renderAchievementsContent() {
    achievementsContent.innerHTML = "<h2>🏆 Conquistas</h2>";
    
    const achievementsList = document.createElement("ul");
    achievementsList.id = "achievements-list";
    
    const allAchievementKeys = Object.keys(achievements);
    
    allAchievementKeys.forEach(key => {
        const achievement = achievements[key];
        const isUnlocked = studentMemory.achievements.has(key);
        const listItem = document.createElement("li");
        
        listItem.classList.add(isUnlocked ? 'unlocked-achievement' : 'locked-achievement');
        listItem.title = achievement.description;

        listItem.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-name">${achievement.name}</div>
            <p>${isUnlocked ? 'Desbloqueada' : achievement.description}</p>
        `;
        
        achievementsList.appendChild(listItem);
    });
    
    achievementsContent.appendChild(achievementsList);
}

function toggleTheme() {
    document.body.classList.toggle("light");
    studentMemory.preferences.theme = document.body.classList.contains('light') ? 'light' : 'dark';
    renderConfigContent(); 
    saveState();
}

function renderConfigContent() {
    configContent.innerHTML = `
        <h2>⚙️ Configurações</h2>
        <div class="static-content-display" id="config-content">
            <p>Personalize sua experiência de aprendizado:</p>
            <ul>
                <li>
                    <strong>Tema:</strong> 
                    <button class="action-button primary" id="toggle-theme-button">${document.body.classList.contains('light') ? 'Alternar para ESCURO' : 'Alternar para CLARO'}</button>
                </li>
                <li>
                    <strong>Dicas ativadas:</strong> 
                    <button class="action-button secondary" id="toggle-hints-button">${studentMemory.preferences.hintsEnabled ? 'DESATIVAR Dicas' : 'ATIVAR Dicas'}</button>
                </li>
            </ul>
            <div class="color-picker">
                <label for="accent-color-picker"><strong>Cor de destaque:</strong></label>
                <input type="color" id="accent-color-picker" value="${studentMemory.preferences.accentColor}">
            </div>
            <p style="margin-top: 20px; color: var(--error-red); font-weight: 500;">
                ATENÇÃO: Use o botão 'Reiniciar' no rodapé para apagar TODOS os seus dados salvos.
            </p>
        </div>
    `;
    document.getElementById("toggle-theme-button").addEventListener("click", toggleTheme);
    document.getElementById("toggle-hints-button").addEventListener("click", () => {
        studentMemory.preferences.hintsEnabled = !studentMemory.preferences.hintsEnabled;
        renderConfigContent();
        showNotification(`Dicas ${studentMemory.preferences.hintsEnabled ? 'ativadas' : 'desativadas'}.`, 'info');
        saveState();
    });
    document.getElementById("accent-color-picker").addEventListener("input", (e) => {
        const newColor = e.target.value;
        document.documentElement.style.setProperty('--accent-color', newColor);
        document.documentElement.style.setProperty('--accent-color-hover', newColor);
        studentMemory.preferences.accentColor = newColor;
        saveState();
    });
}

function renderHelpContent() {
    helpContent.innerHTML = `
        <h2>ℹ️ Ajuda do QuimicAI</h2>
        <p>O **QuimicAI** é um tutor interativo focado em aprofundar seu conhecimento em química, utilizando gamificação para motivar o aprendizado.</p>
        <h3>Funcionalidades Chave:</h3>
        <ul>
            <li>**Tópicos (📚):** Escolha entre 6 grandes áreas da química. Cada tópico tem um conjunto de perguntas que, ao serem completadas sequencialmente, desbloqueiam recompensas.</li>
            <li>**Perfil (👤):** Monitore sua **Taxa de Acerto**, **Nível (XP)** e veja um resumo das suas últimas respostas e **Streak (Acertos seguidos)**.</li>
            <li>**Conquistas (🏆):** Ganhe recompensas por atingir metas como sequência de acertos e domínio de tópicos.</li>
            <li>**Ferramentas (🛠️):** Acesse a **Calculadora de Massa Molar** e outras ferramentas úteis para a resolução de problemas.</li>
            <li>**Revisão (🔄):** (Simulado) Acompanhe as questões que você precisa revisar com base no **espaçamento de tempo** e seu desempenho.</li>
        </ul>
        <p style="margin-top: 15px; font-style: italic;">Se precisar de mais suporte, utilize a seção de "Ajuda" na guia de configurações.</p>
    `;
}

function renderToolsContent() {
    toolsTab.innerHTML = `
        <div class="static-content-display">
            <h2>🛠️ Ferramentas Essenciais</h2>
            <p>Acesse ferramentas rápidas para auxiliar em seus estudos de estequiometria e cálculos químicos.</p>
            
            <ul class="tool-list">
                <li><button class="tool-button" id="molar-calc-btn">Calculadora de Massa Molar</button></li>
            </ul>
            
            <div class="tool-output-area" id="molar-calc-output">
                <h4>Calculadora de Massa Molar</h4>
                <p>Insira uma fórmula química (ex: $$H_2O$$ ou $$C_6H_{12}O_6$$) e calcularemos sua massa molar.</p>
                <input type="text" id="formula-input" placeholder="Ex: H2SO4" class="formula-input">
                <button class="action-button primary" id="calculate-molar-btn">Calcular</button>
            </div>
        </div>
    `;

    document.getElementById("calculate-molar-btn").addEventListener("click", () => {
        const formula = document.getElementById("formula-input").value.trim();
        calculateMolarMass(formula);
        unlockAchievement("used_molar_calc");
    });
}

const molarMasses = {
    "H": 1.01, "C": 12.01, "O": 16.00, "N": 14.01, "S": 32.06, "Na": 22.99, "Cl": 35.45,
    "Fe": 55.85, "K": 39.10, "He": 4.00, "Ne": 20.18, "Ar": 39.95, "F": 19.00, "Br": 79.90, "Ca": 40.08
};

function calculateMolarMass(formula) {
    const outputArea = document.getElementById("molar-calc-output");
    if (!formula) {
        outputArea.innerHTML += `<p style="color: var(--error-red);">⚠️ Por favor, insira uma fórmula válida.</p>`;
        return;
    }
    
    
    const parts = formula.match(/([A-Z][a-z]*)(\d*)/g);
    let totalMass = 0;
    let breakdown = "";
    let isValid = true;

    if (!parts) {
        outputArea.innerHTML += `<p style="color: var(--error-red);">⚠️ Fórmula inválida ou elementos desconhecidos.</p>`;
        return;
    }

    parts.forEach(part => {
        const match = part.match(/([A-Z][a-z]*)(\d*)/);
        if (match) {
            const element = match[1];
            const count = parseInt(match[2] || 1);

            if (molarMasses[element]) {
                const mass = molarMasses[element] * count;
                totalMass += mass;
                breakdown += `${element}: ${molarMasses[element]} g/mol x ${count} = ${mass.toFixed(2)} g/mol<br>`;
            } else {
                breakdown += `<span style="color: var(--error-red);">Elemento ${element} desconhecido.</span><br>`;
                isValid = false;
            }
        }
    });

    if (isValid) {
        outputArea.innerHTML = `
            <h4>Resultado para ${formula}:</h4>
            <div class="element-details-area">
                ${breakdown}
            </div>
            <p style="font-size: 1.2rem; font-weight: 700; color: var(--accent-color); margin-top: 15px;">
                Massa Molar Total: ${totalMass.toFixed(2)} g/mol
            </p>
        `;
    } else {
         outputArea.innerHTML += `<p style="color: var(--error-red);">Não foi possível calcular. Verifique a fórmula.</p>`;
    }
}


function renderReviewContent() {
    reviewTab.innerHTML = `
        <div class="static-content-display">
            <h2>🔄 Revisão Espaçada</h2>
            <p>Seu sistema de flashcards avançado. As questões que você errou (ou acertou há muito tempo) aparecerão aqui para revisão, otimizando a retenção de longo prazo.</p>
            
            <ul id="spaced-review-list">
            </ul>
        </div>
    `;
    
    const reviewList = document.getElementById("spaced-review-list");
    const now = Date.now();
    
    
    const dueReviews = studentMemory.reviewQueue
        .filter(item => item.due <= now)
        .sort((a, b) => a.due - b.due);

    if (dueReviews.length === 0) {
        reviewList.innerHTML = `<li class="review-item-empty">🎉 Não há questões pendentes de revisão. Continue estudando!</li>`;
        return;
    }

    dueReviews.forEach(item => {
        const listItem = document.createElement("li");
        listItem.classList.add("review-item");
        
        
        const timeUntil = new Date(item.due).toLocaleTimeString();
        
        listItem.innerHTML = `
            <span>${item.question}</span>
            <span class="review-due">REVISAR AGORA (${timeUntil})</span>
        `;
        
        reviewList.appendChild(listItem);
    });
    
    reviewList.innerHTML += `<p style="margin-top: 20px; color: var(--info-blue);">Você tem ${dueReviews.length} questões prontas para serem revisadas.</p>`;
}


// === Event Listeners e Funções de Botoes (Vínculo) ===

restartButton.addEventListener("click", () => {
    restartQuiz();
    showTab(topicTab);
    setActiveButton(topicButton);
});

topicButton.addEventListener("click", () => {
    showTab(topicTab);
    setActiveButton(topicButton);
});

profileButton.addEventListener("click", () => {
    updateProfileStats();
    showTab(profileTab);
    setActiveButton(profileButton);
});

configButton.addEventListener("click", () => {
    renderConfigContent();
    showTab(configTab);
    setActiveButton(configButton);
});

helpButton.addEventListener("click", () => {
    renderHelpContent();
    showTab(helpTab);
    setActiveButton(helpButton);
});

achievementsButton.addEventListener("click", () => {
    renderAchievementsContent();
    showTab(achievementsTab);
    setActiveButton(achievementsButton);
}); 

reviewButton.addEventListener("click", () => {
    renderReviewContent();
    showTab(reviewTab);
    setActiveButton(reviewButton);
});

toolsButton.addEventListener("click", () => {
    renderToolsContent();
    showTab(toolsTab);
    setActiveButton(toolsButton);
});

hintButton.addEventListener("click", () => {
    if (studentMemory.currentQuestionData && studentMemory.preferences.hintsEnabled) {
        displayMessage(`💡 Dica: Lembre-se do fundamento: **${studentMemory.currentQuestionData.lesson}**`, "QuimicAI");
    } else {
        showNotification("As dicas estão desativadas ou não há uma questão ativa.", "warning");
    }
});

skipButton.addEventListener("click", () => {
    if (studentMemory.currentQuestionData) {
        displayMessage("Pular...", "Você");
        displayMessage("Entendido. Pulando esta questão. Não se preocupe, vamos revisá-la depois. Sua streak foi resetada.", "QuimicAI");
        studentMemory.streak = 0; 
        
        const currentTopic = studentMemory.currentStage;
        if (studentMemory.topics[currentTopic]) {
            studentMemory.topics[currentTopic].lastQuestionIndex++;
        }
        
        setTimeout(askNextQuestion, 1500);
    }
});


// === Funções de Utilidade (DOM e XP) ===

function displayMessage(text, sender) {
    const messageContainer = document.createElement("div");
    messageContainer.classList.add("message");
    messageContainer.classList.add(sender === "Você" ? "user-message" : "ai-message");

    const senderSpan = document.createElement("span");
    senderSpan.classList.add("sender");
    senderSpan.textContent = sender + ": ";

    const textContent = document.createElement("span");
    textContent.innerHTML = text.replace(/\n/g, '<br>'); 

    messageContainer.appendChild(senderSpan);
    messageContainer.appendChild(textContent);

    conversationDisplay.appendChild(messageContainer);
    conversationDisplay.scrollTop = conversationDisplay.scrollHeight; 
}

function showChoices(choices) {
    choicesArea.innerHTML = "";
    choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.classList.add("choice-button");
        btn.textContent = choice.text;
        btn.addEventListener("click", () => handleUserChoice(choice));
        choicesArea.appendChild(btn);
    });
    hintButton.disabled = false;
    skipButton.disabled = false;
}

function showNotification(message, type) {
    const notification = document.createElement("div");
    notification.classList.add("notification", type);
    notification.textContent = message;
    notificationArea.appendChild(notification);

    setTimeout(() => {
        notification.classList.add("hide");
        notification.addEventListener('transitionend', () => notification.remove());
    }, 5000); 
}

function addXP(amount) {
    const oldLevel = studentMemory.level;
    studentMemory.xp += amount;
    
    let xp_next_level = levelThresholds[studentMemory.level - 1];
    
    while (studentMemory.xp >= xp_next_level && studentMemory.level <= levelThresholds.length) {
        studentMemory.level++;
        studentMemory.xp -= xp_next_level; 
        xp_next_level = levelThresholds[studentMemory.level - 1];
        if (studentMemory.level > oldLevel) {
            showNotification(`⬆️ Nível Atingido! Você agora é Nível ${studentMemory.level}!`, 'success');
            checkAchievements(); // Checa se atingiu nível 5
        }
    }
    
    
    if (amount > 0) {
        showNotification(`+${amount} XP!`, 'info');
    }
    
    updateProfileStats();
    saveState();
}


function updateProgressBar(progress) {
    progressBar.style.width = `${progress}%`;
}


/**
 * Inicializa a aplicação, carregando o estado ou começando o diálogo.
 */
function initializeApp() {
    loadPreferences(); 
    if (loadState()) {
        displayMessage("Bem-vindo de volta! Selecione um **tópico** para continuar ou vá para a aba 'Revisão'.", "QuimicAI");
    } else {
        
        displayMessage("👋 Olá! Sou o **QuimicAI 3.0**, seu tutor avançado de Química. Para começar, selecione um tópico.", "QuimicAI");
    }
    
    showTopicChoices();
    showTab(topicTab);
    setActiveButton(topicButton);
}

initializeApp();