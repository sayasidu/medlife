/* ==========================================================================
   MEDLIFE · CONTEÚDO
   --------------------------------------------------------------------------
   Sarinha, este é o ÚNICO arquivo que você precisa abrir para atualizar o blog.
   Nada de mexer em HTML ou CSS: é só copiar um bloco, colar e trocar o texto.

   COMO FAZER
   • Novo post ............ copie um bloco de "posts" e cole NO TOPO da lista.
   • Novo dia no diário ... copie um bloco de "diario" (a ordem não importa,
                            o site organiza pela data).
   • Nova foto ............ salve a imagem na pasta "fotos/" e acrescente uma
                            linha em "album".
   • Novo recado .......... depois de aprovar o que chegou pelo formulário,
                            acrescente uma linha em "recados".
   • Mudou de semestre .... troque "semestreAtual" logo abaixo.

   REGRAS RÁPIDAS
   • Datas sempre no formato "AAAA-MM-DD" (ex.: "2026-12-12").
   • Cada item termina com vírgula.
   • Texto com aspas duplas dentro? Use aspas simples por fora: 'ela disse "oi"'.
   ========================================================================== */

window.MEDLIFE = {

  /* ---------- QUEM ESCREVE ------------------------------------------------ */
  perfil: {
    nome: "Sara",
    inicioMedicina: "2023-08-04",   // o dia da aprovação — alimenta o contador "dias de Medicina"
    semestreAtual: 7,               // ← troque aqui quando virar o semestre
    totalSemestres: 12
  },

  /* ---------- RETRATO DA CAPA ---------------------------------------------
     Hoje o retrato é só uma imagem parada (sem botão de play).
     poster ... a imagem do retrato
     video .... opcional: caminho de um .mp4 na pasta "midia/" (ex.: "midia/sara.mp4").
                Se preencher, o avatar se mexe sozinho, sem depender do Canva.
     canva .... opcional: vídeo do Canva que abre quando alguém dá play.
                Deixando "video", "canva" e "canvaLink" vazios, o botão de play some.

     Para voltar o vídeo antigo do Canva (avatar de jaleco), é só colar de volta:
       canva:     "https://www.canva.com/design/DAG28MSMbDM/P6brzH0sXI97DKGgw-NcSw/watch?embed",
       canvaLink: "https://www.canva.com/design/DAG28MSMbDM/P6brzH0sXI97DKGgw-NcSw/watch?utm_content=DAG28MSMbDM&utm_campaign=designshare&utm_medium=embeds&utm_source=link"  */
  avatar: {
    poster: "midia/sara-praia.jpg",
    posterWebp: "midia/sara-praia.webp",
    video: "",
    canva: "",
    canvaLink: ""
  },

  /* ---------- HISTÓRIAS (POSTS) -------------------------------------------
     O primeiro da lista vira a capa da seção.
     Dentro de "conteudo", cada linha entre aspas é um parágrafo. Também valem:
       { subtitulo: "Um título no meio do texto" }
       { citacao: "Uma frase em destaque" }
       { foto: "fotos/arquivo.jpg", legenda: "Legenda da foto" }
     Opcional em cada post:  capa: "fotos/arquivo.jpg"                        */
  posts: [
    {
      id: "post-de-volta-setimo-semestre",
      selo: "De volta",
      titulo: "Sumi, surtei e sobrevivi: do 5º ao 7º semestre",
      data: "2026-12-12",
      categoria: "Jornada",
      conteudo: [
        "Olá, littledocs! Como estão por aí?<br> Quanto tempo eu não apareço neste cantinho, né?",
        "Quando criei este blog, a minha intenção sempre foi abrir as portas da minha rotina e conversar de verdade com vocês sobre a LOUCURA — sim, em caps lock — que é cursar Medicina (e eu sei, galera, foi uma escolha totalmente minha!). O problema é que acabei me fechando no meu pequeno mundo de Cecília, naquela ilusão doce de que daria conta da vida acadêmica, da saúde mental e ainda conseguiria atualizar vocês em tempo real. Spoiler: não deu.",
        "Mas cá estou eu de volta! E, para compensar o sumiço, vou tentar resumir em uma linha cronológica como foi essa verdadeira batalha mundial que travei até aqui — sabendo muito bem que ainda é só o começo, né?",
        "Tudo começou quando criei o blog, bem no início do 5º semestre. Só ele já chegou como uma avalanche de matérias novas, sem contar a pressão de sentir que a coisa estava ficando cada vez mais séria. A gente tenta respirar, organizar o cronograma, mas quando pisca...",
        "Veio o 6º semestre emendando nessa onda gigante. Gente, os dias ficaram bem mais apertados, a carga horária pesou, mas, ao mesmo tempo, foi uma fase tão gostosa! Sabe quando você sente que está realmente entrando no ritmo e se apaixonando ainda mais pelo curso? Passou tão rápido que, JURO, eu quase não consegui aproveitar direito :'(",
        'E aí... chegou o 7º semestre.<br> Ele veio todo fantasiado de "vai ser tranquilo, moleza". Olhamos a grade e vimos que tínhamos três dias de folga na semana. Na minha cabeça, o plano era perfeito: "Nossa, que maravilha! Vou colocar tudo em dia, estudar com calma, treinar, ter vida social". Inocente! A realidade bateu na porta com uma montanha interminável de conteúdo para pouquíssima vida e tempo de estudo.',
        { citacao: '"MAS SARA, E OS TRÊS DIAS LIVRES?"' },
        "GENTE, TRÊS DIAS NÃO SÃO NADA! TRÊS DIAS, MEU SENHOR! É tanta matéria acumulada, tanto caso clínico, tanta coisa para revisar que esses dias evaporam em segundos. Era muito conteúdo e pouco tempo para mim, para a vida, para a família. Foi literalmente surto atrás de surto — aquele clássico momento em que você olha para a pilha de PDFs e só consegue rir de nervoso.",
        "Sem brincadeira, acho que foi o semestre que mais me assustou até agora. É o momento em que a ficha cai de vez sobre a responsabilidade que estamos assumindo. Mas eu consegui, galera! Sobrevivi a ele — e, sendo bem sincera, psicologicamente eu nem sei explicar como aguentei firme até o último dia de prova.",
        "Agora, o modo férias está oficialmente ativado! Meu objetivo principal é descansar a mente, recuperar as horas de sono perdidas e recarregar as energias. Mas, junto com esse descanso, já começa a minha preparação focada para o ENAMED. Mais um vilão gigante entrando na minha história — mas vai dar certo!",
        "Prometo tentar não sumir por tanto tempo de novo, porque dividir esse caos com vocês deixa tudo muito mais leve. Me contem nos comentários em que semestre vocês estão ou qual foi a fase mais surtada da faculdade para vocês!",
        "É isso, pessoal. Me sigam para acompanhar os próximos capítulos dessa jornada!"
      ],
      assinatura: "Beijos da Littledoc.",
      cta: "Em que semestre você está? Me conta aqui!"
    },
    {
      id: "post-ia-medicina",
      selo: "Reflexão",
      titulo: "IA nos estudos: vilã ou aliada?",
      data: "2025-10-26",
      categoria: "Tecnologia",
      conteudo: [
        "Gente, preciso falar sobre isso: inteligência artificial.",
        "Desde que o boom da IA começou (lá por 2021, lembra?), ela virou parte do dia a dia de todo mundo. ChatGPT, Gemini, Claude... cada um com seu jeitinho, mas todos querendo facilitar nossa vida. E olha, eu confesso: sou team IA sim!",
        "Quando penso na minha jornada até passar em Medicina, me dá até um frio na barriga. Foram meses de cursinho, simulados todo fim de semana, noites sem dormir e aquele peso de sentir que você não tá dando conta. Se a IA já existisse naquela época do jeito que existe hoje? Nossa, teria me poupado MUITA crise existencial (e muito café).",
        "E quando você entra na faculdade, vem o ciclo básico — dois anos intensos de 'meu Deus, onde eu me meti?'. Foi aí que a IA entrou na minha rotina de vez. E olha, tem gente que torce o nariz, acha que usar IA é 'colar'. Tipo, sério?",
        "A gente tá no século XXI! A tecnologia tá aí pra ser usada. Ou você aprende a aproveitar as ferramentas disponíveis ou fica pra trás — é simples assim.",
        "A IA não faz o trabalho por mim. Ela me ajuda a entender o que tá difícil, organizar o caos da semana, revisar matéria de forma mais inteligente. É tipo ter um professor particular 24h por dia que não perde a paciência quando você pergunta pela décima vez.",
        "Tem gente que fala: 'ah, mas isso vai deixar todo mundo burro'. Não, gente! Vai deixar todo mundo mais EFICIENTE. A diferença é como você usa.",
        "O desafio agora é integrar essa tecnologia ao ensino de forma inteligente. Porque ela veio pra ficar, querendo ou não. E se pode facilitar tanto a vida do estudante quanto a do professor, por que resistir?",
        "No meu caso, a IA já é parte da rotina: me ajuda a planejar o dia, revisar matérias, criar resumos, até me organizar emocionalmente quando tá tudo caótico.",
        "Resumindo: usar IA não é preguiça, é estratégia. É aproveitar o que a tecnologia tem de melhor pra crescer mais rápido.",
        "E você, já usa IA nos estudos? Conta aqui nos comentários! Quero saber se você é team IA ou ainda tá na dúvida. Vamos trocar uma ideia? 💙"
      ],
      assinatura: "Com carinho, Sara 💜",
      cta: "E aí, você usa IA? Me conta aqui!"
    },
    {
      id: "post-segundo-mes",
      selo: "Relato",
      titulo: "Semana que testou minha sanidade",
      data: "2025-10-11",
      categoria: "Rotina",
      conteudo: [
        "Eu podia começar esse post dizendo que foi tudo lindo, que dormi minhas 8 horas, comi bem, estudei com calma... mas seria mentira. A segunda semana de outubro foi CAÓTICA.",
        "Segunda-feira já começou pesada: prova de Técnica Cirúrgica. Gente, eu revisei traumas antigos nessa prova (risos nervosos). Mas sabe o que foi? Estudei o suficiente pra não sair chorando de lá. E, olha, foi melhor do que eu esperava!",
        "Terça? Tutoria. Esse semestre resolveu nos colocar à prova TODO DIA. É abertura de caso, fechamento, leitura 'aprofundada' (que a gente sabe que é só um modo bonito de falar 'lê isso tudo aqui'). Tamo no módulo de Aparelho Digestório e... complicado, viu?",
        "Conversando com os amigos, a maioria disse que não curtiu. Eu ainda tô em dúvida se gostei ou não, mas concordo: tá sendo punk. Não pelo conteúdo em si, mas pela quantidade de coisa acontecendo AO MESMO TEMPO.",
        "A semana passou voando (ou arrastando, dependendo da hora). Quinta chegou com mais uma prova: Habilidades de Clínica Médica. Essa eu PRECISAVA ir bem. E fui... razoável. Perdi 0,5 por falta de atenção (ai, meu coração). Mas passei, gente! E no final das contas, é isso que importa.",
        "Pra fechar a semana: PICTória de hanseníase e tutoria de síndrome dispéptica. Foi café, desespero controlado e muita, MUITA organização mental.",
        "Resumo da semana: caótica, cansativa, mas SOBREVIVI. E no final, isso já é uma vitória. 💪"
      ],
      assinatura: "Com carinho, Sara 💜",
      cta: "Já passou por uma semana assim? Me conta!"
    },
    {
      id: "post-inicio-sonho",
      selo: "Memória",
      titulo: "Como tudo começou — agosto de 2023",
      data: "2025-10-05",
      categoria: "Jornada",
      conteudo: [
        "Dia 4 de agosto de 2023. Esse foi o dia que mudou tudo: EU PASSEI EM MEDICINA! 🎉",
        "Olha, não foi fácil chegar até aqui. Teve cursinho, simulado, crise existencial às 2h da manhã, aquela voz na cabeça dizendo 'você não vai conseguir'. Sempre tive a sensação de que eu era a 'menos inteligente' da família, sabe? Tipo, todo mundo brilhante e eu ali, tentando acompanhar.",
        "Mas adivinha? EU CONSEGUI. E consegui por mim mesma, com meu esforço, meu suor (e muito café). Claro que minha família foi essencial — sem eles, não sei se teria aguentado a pressão.",
        "Tem gente que achou estranho eu querer fazer uma segunda graduação. 'Ah, você já tem uma formação, pra quê outra?' Mas gente, EU QUERIA MEDICINA. Não foi decisão de última hora, foi um sonho que eu lutei pra conquistar. E valeu CADA segundo.",
        "E sabe o melhor? Descobri que passei no dia do aniversário do meu pai. Foi tipo um presente duplo: pra mim e pra ele. ❤️",
        "Esses primeiros dois anos passaram voando — intensos, desafiadores, insanos, mas incríveis. No meio dessa loucura toda, conheci um grupo de amigos que virou minha família aqui. A gente se apelidou de 'Greys Anatomy' (com todo o drama que o nome sugere). Hoje, eles são parte essencial da minha história.",
        "Esse é meu primeiro post nesse espaço. Tô me adaptando ainda, mas a ideia é compartilhar tudo com vocês — os altos, os baixos, os surtos, as vitórias. Espero que você embarque nessa jornada comigo! 💜"
      ],
      assinatura: "Com carinho, Sara 💜",
      cta: "E você, como foi sua jornada até aqui? Conta pra mim!"
    }
  ],

  /* ---------- DIÁRIO DE BORDO ---------------------------------------------
     Opcional em cada dia:
       post: "id-de-um-post"   → mostra o link "Ler o relato completo"
       fotos: ["fotos/a.jpg"]  → mostra as fotos do dia                        */
  diario: [
    {
      data: "2025-10-10",
      titulo: "Semana de guerra: eu venci.",
      texto: "Tirei o jaleco da guerra e sobrevivi a mais uma semana caótica — duas provas, uma de habilidades cirúrgicas e outra de clínica médica. Foi suor, café e um leve toque de desespero, mas venci.",
      post: "post-segundo-mes"
    },
    {
      data: "2025-10-06",
      titulo: "TPP - Tensão Pré Prova",
      texto: "Clima tenso entre os brothers. UBS com paciente psiquiátrico, prova de Técnica Cirúrgica, e eu fingindo estabilidade emocional pra não perder a sanidade e o respeito dos preceptores."
    },
    {
      data: "2025-10-05",
      titulo: "Estudismo",
      texto: "Dupla do dia: café e desespero — combinação clássica para quem tem prova de Técnica Cirúrgica e nenhuma vontade de encarar o bisturi dos livros. Conclusão científica: produzi um site, zero neurônios úteis. Diagnóstico final? Inutilidade aguda em tom maior."
    },
    {
      data: "2025-09-29",
      titulo: "Manhã no laboratório de habilidades",
      texto: "Dupla com meu amigo Tygas (nome fictício) na aula de Técnica Cirúrgica. Treinamos sutura Donatti e simples — primeira do semestre (a minha não vale). Mãos trêmulas, mas coordenação vindo aí."
    },
    {
      data: "2025-09-25",
      titulo: "Último dia de Clínica Médica Geral",
      texto: "Último dia de Clínica Médica na Clínica Integrada. Dois atendimentos, muita troca e boas risadas com meu amigo Matthew (nome artístico, claro)."
    },
    {
      data: "2025-09-22",
      titulo: "UBS Time + Descanso",
      texto: "UBS Quilombo, dois pacientes incríveis e uma tarde mergulhada na tutoria de terça. Medicina me cansa, mas me preenche."
    }
  ],

  /* ---------- A JORNADA, CAPÍTULO POR CAPÍTULO ----------------------------
     Cada semestre é um capítulo. Cada capítulo aceita: texto (parágrafos),
     citacao, grade e links.

     "ano: 4" .......... junta os capítulos no índice (1º ano, 2º ano...).
     "semestres: [8]" .. liga o capítulo à bolinha da trilha de 12 semestres.
     "grade" ........... a linha do tempo do semestre, sempre nesta ordem:
         tutorias ........ os módulos — o site numera sozinho (Módulo 1, 2, 3)
         pic ............. o Programa de Interação Comunitária
         habilidades ..... o nome e a lista de habilidades
         extensionista ... o Programa Extensionista Integrador
         fecho ........... opcional: como o semestre terminou
       Quer comentar um módulo? Troque o nome por um bloco:
         { titulo: "Clínica da Dor", quando: "Semanas 1-3", texto: "Como foi..." }
     "emEscrita: true" . mostra o bilhete "este capítulo ainda está sendo escrito".
                         Para outro recado no bilhete: emEscrita: "seu recado aqui".
     "atual: true" ..... marca o capítulo de agora.

     VIROU O SEMESTRE? Copie um capítulo inteiro, troque os textos e a grade,
     passe o "atual: true" para ele e atualize "semestreAtual" lá em cima.      */
  capitulos: [
    {
      id: "prologo",
      rotulo: "Prólogo",
      periodo: "Antes de 2023",
      titulo: "Antes do jaleco",
      texto: [
        "Antes de qualquer estetoscópio, teve cursinho, simulado e crise existencial às 2h da manhã. E teve também a coragem de encarar uma segunda graduação, mesmo com gente achando estranho."
      ],
      citacao: {
        texto: "Não foi decisão de última hora, foi um sonho que eu lutei pra conquistar. E valeu CADA segundo.",
        post: "post-inicio-sonho"
      }
    },
    {
      id: "aprovacao",
      rotulo: "A aprovação",
      periodo: "4 de agosto de 2023",
      titulo: "O dia que mudou tudo",
      texto: [
        "O resultado saiu justamente no dia do aniversário do meu pai. Presente duplo: pra mim e pra ele."
      ],
      citacao: {
        texto: "Dia 4 de agosto de 2023. Esse foi o dia que mudou tudo: EU PASSEI EM MEDICINA!",
        post: "post-inicio-sonho"
      }
    },

    /* ===== 1º ANO · ciclo básico ===== */
    {
      id: "semestre-1",
      rotulo: "1º semestre",
      periodo: "2023/2",
      ano: 1,
      semestres: [1],
      titulo: "Primeiros passos",
      texto: [
        "Aqui começa o ciclo básico: dois anos intensos de “meu Deus, onde eu me meti?”. Foi também quando a IA entrou de vez na rotina de estudos e quando conheci o grupo de amigos que virou família — a gente se apelidou de “Greys Anatomy”, com todo o drama que o nome sugere."
      ],
      grade: {
        tutorias: [
          "Iniciação ao Ensino Médico",
          "Fundamentos da Fisiologia Humana",
          "Processos Metabólicos"
        ],
        pic: "Programa de Interação Comunitária I",
        habilidades: {
          nome: "Habilidades Médicas I",
          itens: [
            "Habilidades de Comunicação",
            "Habilidades Laboratoriais",
            "Habilidades Técnicas",
            "Habilidades de Informática"
          ]
        },
        extensionista: "Programa Extensionista Integrador I"
      }
    },
    {
      id: "semestre-2",
      rotulo: "2º semestre",
      periodo: "2024/1",
      ano: 1,
      semestres: [2],
      titulo: "Agressão e defesa",
      texto: [
        "Segundo semestre do ciclo básico: o corpo funcionando, se defendendo e reagindo ao ambiente — das funções orgânicas às intoxicações."
      ],
      grade: {
        tutorias: [
          "Funções Orgânicas",
          "Mecanismos de Agressão e Defesa — Resposta celular e humoral",
          "Interação com o Meio Ambiente e Intoxicações"
        ],
        pic: "Programa de Interação Comunitária II",
        habilidades: {
          nome: "Habilidades Médicas II",
          itens: [
            "Habilidades de Comunicação",
            "Habilidades Laboratoriais",
            "Habilidades Técnicas",
            "Habilidades de Informática"
          ]
        },
        extensionista: "Programa Extensionista Integrador II"
      }
    },

    /* ===== 2º ANO · ciclo básico ===== */
    {
      id: "semestre-3",
      rotulo: "3º semestre",
      periodo: "2024/2",
      ano: 2,
      semestres: [3],
      titulo: "Do embrião à memória",
      texto: [
        "O 2º ano abre acompanhando a vida desde o comecinho: saúde reprodutiva e embriologia, recém-nascido e lactente e, para fechar, fisiologia neuro-sensorial e memória."
      ],
      grade: {
        tutorias: [
          "Saúde Reprodutiva, Materno-Fetal e Embriologia",
          "Saúde do Recém-Nascido e Lactente",
          "Fisiologia Neuro-Sensorial e Memória"
        ],
        pic: "Programa de Interação Comunitária III",
        habilidades: {
          nome: "Habilidades Médicas III",
          itens: [
            "Habilidades em Comunicação",
            "Habilidades Terapêuticas",
            "Habilidades Técnicas"
          ]
        },
        extensionista: "Programa Extensionista Integrador III"
      }
    },
    {
      id: "semestre-4",
      rotulo: "4º semestre",
      periodo: "2025/1",
      ano: 2,
      semestres: [4],
      titulo: "Fechando o ciclo básico",
      texto: [
        "Último semestre do ciclo básico: carcinogênese, saúde da mulher e saúde do idoso."
      ],
      citacao: {
        texto: "Esses primeiros dois anos passaram voando — intensos, desafiadores, insanos, mas incríveis.",
        post: "post-inicio-sonho"
      },
      grade: {
        tutorias: [
          "Carcinogênese",
          "Saúde da Mulher",
          "Saúde do Idoso"
        ],
        pic: "Programa de Interação Comunitária IV",
        habilidades: {
          nome: "Habilidades Médicas IV",
          itens: [
            "Habilidades Laboratoriais",
            "Habilidades em Comunicação",
            "Habilidades Terapêuticas",
            "Habilidades Técnicas"
          ]
        },
        extensionista: "Programa Extensionista Integrador IV"
      }
    },

    /* ===== 3º ANO · ciclo clínico ===== */
    {
      id: "semestre-5",
      rotulo: "5º semestre",
      periodo: "2025/2",
      ano: 3,
      semestres: [5],
      titulo: "Meu 5º semestre",
      texto: [
        "Deixa eu te contar como foi esse semestre — os módulos, os desafios e aquele mix de emoções que só quem vive sabe."
      ],
      grade: {
        tutorias: [
          {
            titulo: "Clínica da Dor",
            quando: "Semanas 1-3",
            texto: "Revisão de anatomia, fisiologia básica e organização dos materiais principais sobre a dor - módulo tranquilo"
          },
          {
            titulo: "Clínica do Aparelho Digestivo",
            quando: "Semanas 3-6",
            texto: "Tutoria: discussão de casos clínicos do Aparelho Digestório, risadas entre lágrimas, e aquele desespero coletivo que, milagrosamente, acaba dando certo (Assim espero)."
          },
          {
            titulo: "Bases Clínicas da Infectologia",
            quando: "Semanas 6-8",
            texto: "Desfile de bactérias, vírus e desesperos. Casos clínicos temperados com esperança ilusória, surtos ocasionais (mentais e infecciosos) e, surpreendentemente, bons resultados no final — milagre ou resistência cruzada, ninguém sabe."
          }
        ],
        pic: "Programa de Interação Comunitária V",
        habilidades: {
          nome: "Habilidades Médicas V",
          itens: [
            "Habilidades em Técnica Cirúrgica",
            "Habilidades em Clínica Médica",
            "Habilidades Terapêuticas",
            "Habilidades Laboratoriais"
          ]
        },
        extensionista: "Programa Extensionista Integrador V",
        fecho: {
          titulo: "Avaliação & Reflexão",
          quando: "Semanas 9-10",
          texto: "Provas práticas, portfólios reflexivos e planejamento para o próximo ciclo e choros de alívio ou de desespero."
        }
      },
      links: [
        { rotulo: "Ler “Semana que testou minha sanidade”", post: "post-segundo-mes" },
        { rotulo: "Ver o diário desse semestre", href: "#diario" }
      ]
    },
    {
      id: "semestre-6",
      rotulo: "6º semestre",
      periodo: "2026/1",
      ano: 3,
      semestres: [6],
      titulo: "Saúde mental em pauta",
      texto: [
        "Teve Saúde Mental e Políticas Públicas no caminho. O estudo rendeu até uma linha do tempo da Reforma Psiquiátrica Brasileira — e, no meio do semestre, nasceu a calculadora de leitura."
      ],
      grade: {
        tutorias: [
          "Síndrome Consumptiva",
          "Bases de Hematologia",
          "Fundamentos em Saúde Mental"
        ],
        pic: "Programa de Interação Comunitária VI",
        habilidades: {
          nome: "Habilidades Médicas VI",
          itens: [
            "Habilidades em Técnica Cirúrgica",
            "Habilidades em Clínica Médica",
            "Habilidades em Saúde Mental"
          ]
        },
        extensionista: "Programa Extensionista Integrador VI"
      },
      links: [
        { rotulo: "Abrir a linha do tempo da Reforma Psiquiátrica", href: "mindtimeline.html" },
        { rotulo: "Abrir a calculadora de leitura", href: "leitura.html" }
      ],
      emEscrita: true
    },

    /* ===== 4º ANO · ciclo clínico ===== */
    {
      id: "semestre-7",
      rotulo: "7º semestre",
      periodo: "2026/2",
      ano: 4,
      semestres: [7],
      titulo: "Capítulo em andamento",
      texto: [
        "É o capítulo de agora. As histórias ainda estão sendo vividas — e o jogo de instrumentação cirúrgica ganhou versão nova no meio do caminho."
      ],
      grade: {
        tutorias: [
          "Distúrbios Cardiorrespiratórios e Edemas",
          "Distúrbios Locomotores",
          "Bases da Neurologia Clínica"
        ],
        pic: "Programa de Interação Comunitária VII",
        habilidades: {
          nome: "Habilidades Médicas VII",
          itens: [
            "Habilidades em Cirurgia Geral",
            "Habilidades em Clínica Médica",
            "Habilidades em Pediatria"
          ]
        },
        extensionista: "Programa Extensionista Integrador VII"
      },
      links: [
        { rotulo: "Jogar a instrumentação cirúrgica", href: "instrumentação.html" }
      ],
      emEscrita: true,
      atual: true
    },
    {
      id: "semestre-8",
      rotulo: "8º semestre",
      periodo: "2027/1",
      ano: 4,
      semestres: [8],
      titulo: "Incógnita",
      texto: [
        "Por enquanto, o 8º semestre é uma incógnita. Quando a grade sair, ela vem morar aqui."
      ],
      emEscrita: "a grade ainda é uma incógnita…"
    }
  ],

  /* ---------- CAIXA DE FERRAMENTAS ---------------------------------------- */
  ferramentas: [
    {
      nome: "Planejador de Estudos",
      tipo: "Rotina",
      descricao: "Organize seus estudos e acompanhe seu desempenho acadêmico.",
      chamada: "Acessar meu planner",
      href: "plannerstudy.html",
      icone: "planner",
      destaque: true
    },
    {
      nome: "Gerenciador de Tarefas",
      tipo: "Organização",
      descricao: "Organize seu dia, acompanhe seu progresso e faça reflexões diárias sobre sua jornada acadêmica. Ferramenta interativa completa!",
      chamada: "Acessar minhas tarefas",
      href: "tarefas.html",
      icone: "tarefas"
    },
    {
      nome: "Calculadora de Boletim",
      tipo: "Notas",
      descricao: "Organize suas notas e acompanhe seu desempenho acadêmico.",
      chamada: "Acessar meu boletim",
      href: "boletim.html",
      icone: "boletim"
    },
    {
      nome: "Controle de Faltas",
      tipo: "Frequência",
      descricao: "Gerencie suas faltas acadêmicas de forma inteligente e moderna.",
      chamada: "Conferir minhas faltas",
      href: "faltas.html",
      icone: "faltas"
    },
    {
      nome: "Calculadora de Leitura",
      tipo: "Leitura",
      descricao: "Calibre uma vez. Depois é só ir atualizando a página atual.",
      chamada: "Calcular minha leitura",
      href: "leitura.html",
      icone: "leitura"
    },
    {
      nome: "Jogo de Instrumentação Cirúrgica",
      tipo: "Jogo",
      descricao: "Aprenda de forma interativa os principais instrumentos cirúrgicos e suas funções. Teste seu conhecimento!",
      chamada: "Jogar agora",
      href: "instrumentação.html",
      icone: "jogo",
      noturno: true
    },
    {
      nome: "Reforma Psiquiátrica Brasileira",
      tipo: "Linha do tempo",
      descricao: "Os marcos históricos que transformaram a saúde mental no Brasil — da lógica manicomial ao cuidado territorial.",
      chamada: "Percorrer a linha do tempo",
      href: "mindtimeline.html",
      icone: "linha"
    }
  ],

  /* ---------- ÁLBUM --------------------------------------------------------
     A seção "Álbum" só aparece no site quando houver pelo menos uma foto aqui.
     Exemplo:
       { foto: "fotos/jaleco.jpg", legenda: "Primeiro dia de jaleco", data: "2023-08-21" },
     Dica: fotos com até ~1600px de largura deixam o site leve.               */
  album: [
  ],

  /* ---------- MURAL DE RECADOS (comentários aprovados) -------------------- */
  recados: [
    {
      autor: "Sara",
      autora: true,
      titulo: "Oi, bem-vindo(a)! ✨",
      texto: "Esse espacinho aqui é nosso! Pode deixar sua mensagem, contar como tá sendo sua jornada, desabafar, celebrar ou só dizer um \"oi\" mesmo. Quero muito saber o que você tem a dizer! Vamos conversar? 💙"
    },
    {
      autor: "Lucas",
      titulo: "Que site incrível!",
      texto: "Sara, que trabalho lindo você fez aqui! O design tá perfeito e o jeito que você escreve é super real e acolhedor. Sucesso na sua jornada, futura doutora! Já tô acompanhando. 🙌"
    },
    {
      autor: "Ana",
      titulo: "Me identifiquei demais!",
      texto: "Tô no 5º semestre também e aparelho digestório tá sendo punk mesmo! Mas ler seus relatos me faz sentir menos sozinha nessa loucura. Obrigada por compartilhar, de verdade! 💪💜"
    }
  ]
};
