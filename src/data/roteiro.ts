export interface Dialogue {
  character: string;
  direction?: string;
  text: string;
}

export interface Music {
  number: number;
  title: string;
  artist: string;
  direction?: string;
}

export interface Scene {
  id: string;
  title: string;
  direction?: string;
  dialogues: Dialogue[];
  music?: Music;
  narratorDirection?: string;
}

export interface Act {
  number: number;
  title: string;
  subtitle: string;
  scenes: Scene[];
  icon: string;
}

export interface Character {
  name: string;
  description: string;
  category: 'principal' | 'discipulo' | 'apoio';
}

export interface TechnicalInfo {
  repertorio: { number: number; music: string; artist: string; moment: string }[];
  cenografia: string[];
  figurino: { personagem: string; figurino: string }[];
  iluminacao: { momento: string; iluminacao: string }[];
  cruzesApelo: string[];
  versiculos: string[];
  estrutura: { ato: string; conteudo: string; tempo: string }[];
}

export const metaInfo = {
  title: "EM MEMÓRIA DE MIM",
  subtitle: "Cantata de Páscoa 2026",
  location: "Colégio Batista em Caruaru",
  reference: '"Fazei isto em memória de mim." — Lucas 22:19 (ARA)',
  local: "Praça pública / Anfiteatro",
  duration: "1h40 a 2h",
  audience: "~400 pessoas",
};

export const characters: Character[] = [
  { name: "APRESENTADOR / PASTOR", description: "Autoridade espiritual da noite", category: "principal" },
  { name: "VENDEDORA DE OVOS", description: "Criança em roupa moderna; transforma-se no Narrador", category: "principal" },
  { name: "NARRADOR", description: "Conduz toda a história e as ministrações", category: "principal" },
  { name: "JESUS", description: "Personagem central da narrativa da Paixão", category: "principal" },
  { name: "PEDRO", description: "Impulsivo, leal, nega JESUS três vezes", category: "discipulo" },
  { name: "JOÃO", description: "O mais jovem, próximo de JESUS, amoroso", category: "discipulo" },
  { name: "TIAGO (filho de Zebedeu)", description: "Busca grandeza, aprende humildade", category: "discipulo" },
  { name: "ANDRÉ", description: "Irmão de Pedro, sempre apresenta pessoas a JESUS", category: "discipulo" },
  { name: "FILIPE", description: 'Curioso, pede: "Mostra-nos o PAI"', category: "discipulo" },
  { name: 'BARTOLOMEU (Natanael)', description: '"Pode vir algo bom de Nazaré?"', category: "discipulo" },
  { name: "MATEUS", description: "Ex-cobrador de impostos, conhece o peso da dívida e do perdão", category: "discipulo" },
  { name: "TOMÉ", description: "Questionador, mas sincero na fé", category: "discipulo" },
  { name: "TIAGO (filho de Alfeu)", description: "Pouco conhecido, mas igualmente chamado", category: "discipulo" },
  { name: "TADEU (Judas, filho de Tiago)", description: "Tímido, pergunta como JESUS se manifesta", category: "discipulo" },
  { name: "SIMÃO ZELOTE", description: "Ex-revolucionário, troca a espada pela fé", category: "discipulo" },
  { name: "JUDAS ISCARIOTES", description: "O traidor, revoltado, sem remorso", category: "discipulo" },
  { name: "HOMEM DO CÂNTARO", description: "Figurante", category: "apoio" },
  { name: "DONO DA CASA", description: "Recebe Pedro e João no cenáculo", category: "apoio" },
  { name: "MARIA (mulher idosa)", description: "Prepara a mesa da Ceia", category: "apoio" },
  { name: "MARTA", description: "Prática, organiza os detalhes do cenáculo", category: "apoio" },
  { name: "MULHER JOVEM (serva)", description: "Auxilia no preparo", category: "apoio" },
  { name: "PROFESSORES (4)", description: "Conduzem os alunos na abertura", category: "apoio" },
  { name: "ADOLESCENTES (2)", description: "Interagem com a Vendedora", category: "apoio" },
  { name: "MENINA", description: "Dialoga com a Vendedora sobre a verdadeira Páscoa", category: "apoio" },
  { name: "MULHERES DE JERUSALÉM", description: "Choram na Via Dolorosa", category: "apoio" },
  { name: "MARIA MADALENA", description: "Vai ao túmulo, encontra JESUS ressuscitado", category: "apoio" },
  { name: "SIMÃO DE CIRENE", description: "Ajuda JESUS a carregar a cruz", category: "apoio" },
  { name: "SOLDADOS ROMANOS", description: "Prendem e crucificam JESUS", category: "apoio" },
  { name: "CENTURIÃO", description: '"Verdadeiramente, este era o FILHO DE DEUS!"', category: "apoio" },
  { name: "ANJO(S)", description: "Anuncia(m) a ressurreição", category: "apoio" },
  { name: "DOIS LADRÕES", description: "Um blasfema, outro crê", category: "apoio" },
  { name: "ANÁS, CAIFÁS, PILATOS, HERODES", description: "Nos julgamentos", category: "apoio" },
  { name: "MULTIDÃO", description: 'Grita "Crucifica-O!"', category: "apoio" },
  { name: "MALCO", description: "Servo do sumo sacerdote", category: "apoio" },
];

export const acts: Act[] = [
  {
    number: 1,
    title: "ATO I",
    subtitle: "A TROCA",
    icon: "🔄",
    scenes: [
      {
        id: "ato1-cena1",
        title: "Cena 1: Abertura Solene",
        direction: "Luzes da plateia se apagam suavemente. No palco, cenário simples: ao centro, uma cruz de madeira grande coberta por tecido roxo. À esquerda, uma mesa vazia. Silêncio expectante por 5 a 10 segundos. O APRESENTADOR entra pelo centro, sob um foco de luz.",
        dialogues: [
          {
            character: "APRESENTADOR",
            direction: "Voz calma, cheia de autoridade espiritual. Espera o silêncio total.",
            text: `"Boa noite, amados pais, familiares, irmãos em CRISTO e amigos.

Nesta noite tão especial, não estamos apenas reunidos para assistir uma simples apresentação das crianças do Colégio Batista em Caruaru. Estamos aqui para fazer uma jornada. Uma jornada através do tempo, até o coração do maior evento da história da humanidade.

Antes de começarmos, quero que todos respirem fundo e deixem o barulho do mundo lá fora. Os problemas, as contas, as preocupações... Por algumas horas, vamos nos transportar para Jerusalém, lá no ano 33 d.C.

Sobretudo, mais do que isso: vamos permitir que o ESPÍRITO SANTO fale aos nossos corações através daquilo que veremos.

Vamos orar?"`
          },
          {
            character: "APRESENTADOR",
            direction: "Inclina a cabeça em reverência.",
            text: `"DEUS ETERNO, PAI DE NOSSO SENHOR JESUS CRISTO,

Neste momento solene, abençoa este lugar. Santifica nossas mentes e corações. Que cada palavra dita neste palco seja eco da TUA PALAVRA. Que cada cena encenada revele um pouco mais de TUA GLÓRIA.

Abençoa nossas crianças. Dê-lhes a unção do ESPÍRITO SANTO, tira todo embaraço e lhes conceda paixão por TEU NOME. Que eles não apenas representem personagens, mas testemunhem da verdade que transformou e ainda transforma suas vidas.

E a nós, que estamos aqui para mais este culto de exaltação a TI, e a todos que estão aí sentadinhos nestes bancos, dá-nos olhos espirituais para vermos além de uma apresentação. Para contemplarmos o CORDEIRO DE DEUS que tira o pecado do mundo. Para sermos transformados pelo mesmo poder que ressuscitou a JESUS dentre os mortos.

E assim que eu oro em nome de JESUS CRISTO, nosso SALVADOR. Amém."`
          },
          {
            character: "APRESENTADOR",
            direction: "Pega uma Bíblia. Segura-a com reverência.",
            text: `"Vamos participar da Leitura Bíblica. Ouçam a Palavra do SENHOR no evangelho de Lucas, capítulo 22, versículos 7 a 13:"`
          },
          {
            character: "APRESENTADOR",
            direction: "Lê com clareza, pausando nos momentos-chave.",
            text: `"'Chegou, pois, o dia dos pães ásmos, em que importava sacrificar a Páscoa. E mandou a Pedro e a João, dizendo: Ide, preparai-nos a Páscoa, para que a comamos. E eles lhe perguntaram: Onde queres que a preparemos? E ele lhes disse: Eis que, quando entrardes na cidade, encontrareis um homem levando um cântaro de água; segui-o até a casa em que ele entrar. E direis ao pai de família da casa: O Mestre te diz: Onde está o aposento em que hei de comer a Páscoa com os meus discípulos? Então, ele vos mostrará um grande cenáculo mobilado; aí fazei os preparativos. E, indo eles, acharam tudo como lhes dissera e prepararam a Páscoa.'"`
          },
          {
            character: "APRESENTADOR",
            direction: "Fecha a Bíblia. Olha para o público.",
            text: `"E agora, com os nossos corações preparados, vamos começar nossos louvores através da Cantata: EM MEMÓRIA DE MIM!"`
          },
        ],
      },
      {
        id: "ato1-cena2",
        title: "Cena 2: A Vendedora na Praça",
        direction: "Som de praça pública animada. Crianças conversam baixo. Professores entram com os alunos, organizando fileiras. Entra uma criança como vendedora, carregando uma cesta colorida com ovos de chocolate, coelhinhos e cartazes com preços: \"Ovo 250g - R$15\", \"Coelhinho 100g - R$8\".",
        dialogues: [
          {
            character: "VENDEDORA",
            direction: "Voz alta e esperta, gesticulando",
            text: `"Páscoa chegando! Páscoa chegando! Ei, pessoal! Ei, olhem pra mim, agora é a hora de olhar pra cá, sim, pra mim, porque eu tenho uma coisa muito importante pra dizer: sabem que a Páscoa está chegando? Pois bem, olha só os ovos de chocolate lindos!

Ovo de 250g por só R$15!
Coelhinho recheado por R$8!
Compre agora, leva pra casa, pro feriado!
Tem de todos os gostos: ao leite, branco, com granulado!
Quem compra dois ganha um pirulito de graça!
Corre que tá acabando! Páscoa é chocolate, é alegria, é festa! Quem quer?"`
          },
          {
            character: "ALUNO 1",
            direction: "Curioso",
            text: `"Ei, quanto é o maior ovo?"`
          },
          {
            character: "VENDEDORA",
            direction: "Rápida",
            text: `"O de 500g? R$25! Tá uma delícia, experimenta um pedacinho! Mas olha, hoje é o dia! Compre pra família toda!"`
          },
          {
            character: "PROFESSOR 1",
            direction: "Interrompendo com carinho, mas firme",
            text: `"Calma aí, pequena vendedora... Páscoa é bom sim, chocolate é gostoso. Mas espera um pouquinho. Hoje nós vamos lembrar da verdadeira PÁSCOA. Não é só ovo, coelho e chocolate. É JESUS dizendo:

'TOMAI E COMEI; ISTO É O MEU CORPO, QUE É DADO POR VÓS. FAZEI ISTO EM MEMÓRIA DE MIM.' (Lucas 22:19)"`
          },
          {
            character: "VENDEDORA",
            direction: "Parando, curiosa",
            text: `"Em memória de quem?"`
          },
          {
            character: "PROFESSORA 2",
            direction: "Olhando para todos",
            text: `"Em memória de JESUS CRISTO, o CORDEIRO DE DEUS. A PÁSCOA não começa com chocolate. Começa com DEUS amando o mundo:

'Porque DEUS amou o mundo de tal maneira que deu o seu FILHO unigênito, para que todo aquele que NELE crê não pereça, mas tenha a vida eterna.' (João 3:16)

'EIS O CORDEIRO DE DEUS, QUE TIRA O PECADO DO MUNDO!' (João 1:29)"`
          },
          {
            character: "PROFESSOR 3",
            direction: "Para a vendedora e alunos",
            text: `"Vem cá, senta com a gente. Guarda os ovos um pouquinho. Hoje o ESPÍRITO SANTO vai te mostrar que a PÁSCOA verdadeira é sobre CRUZ, SANGUE, PERDÃO e uma NOVA VIDA em CRISTO JESUS."`
          },
          {
            character: "VENDEDORA",
            text: `"Vocês usam umas palavras complicadas..."`
          },
          {
            character: "MENINA",
            direction: "Com naturalidade",
            text: `"É, meu bem, já vi que você nunca leu a Bíblia. Mas pelo menos já ouviu dizer que JESUS é o CAMINHO? ELE mesmo disse:

'EU SOU o CAMINHO, e a VERDADE, e a VIDA; ninguém vem ao PAI senão por MIM.' (João 14:6)

ELE é o único caminho, a única verdade, e o único que leva para o céu."`
          },
          {
            character: "VENDEDORA",
            direction: "Sentando, ainda com a cesta",
            text: `"Tá bom... mas depois eu vendo?"`
          },
          {
            character: "MENINA",
            direction: "Sorrindo",
            text: `"Sem problema."`
          },
          {
            character: "PROFESSORA 4",
            direction: "Rindo doce, voltada às crianças",
            text: `"Depois a gente conversa sobre chocolate. Mas agora, silêncio. Vamos ver a peça EM MEMÓRIA DE JESUS. Se o coração apertar, se der vontade de chorar ou de agradecer, é o ESPÍRITO SANTO falando lá dentro. Porque JESUS também disse:

'EU SOU a luz do mundo; quem ME segue não andará nas trevas, pelo contrário, terá a luz da vida.' (João 8:12)

Hoje ELE quer acender essa LUZ no seu coração."`
          },
          {
            character: "PROFESSOR 1",
            direction: "Concluindo",
            text: `"Então, em reverência:

DEUS no TRONO,
JESUS na CRUZ,
ESPÍRITO SANTO nos corações. Amém."`
          },
        ],
        narratorDirection: "Todos se aquietam. Luz foca no palco. Vendedora fica no público como espectadora — ela voltará em breve.",
      },
      {
        id: "ato1-cena3",
        title: "Cena 3: As Trocas — O Narrador Desperta",
        direction: "A Vendedora volta ao palco. Está sozinha, atrás de sua barraca/cesta de ovos. A luz muda: sai a luz colorida e vibrante, entra uma luz fria e intimista. Enquanto ela arruma os ovos, ouve-se uma voz em off com eco.",
        dialogues: [
          {
            character: "NARRADOR (OFF)",
            text: `"Mas atenção: nossa história não começa na Jerusalém antiga, nem no palácio de Herodes, nem nas colinas da Galileia distante, mas aqui, no presente. Porque a mesma TROCA que veremos ainda acontece hoje: trocamos o ETERNO pelo temporário, o SAGRADO pelo comercial, o SACRIFÍCIO pelo entretenimento.

Nossa história começa aqui. Agora. Neste exato momento. Neste lugar de adoração e aí nessa bancada. Sobretudo, no seu coração e no meu coração.

Porque a mesma TROCA que testemunharemos neste palco não está numa caixinha guardada do passado. Ela pulsa viva, latejante e trágica, ainda hoje, nas ruas onde você caminha, nas telas que você desliza, nas vitrines que você contempla.

Por que? Porque temos feito trocas inequívocas:

Trocamos o eterno pelo temporário...
Mas ELE não.
ELE trocou a glória eterna pela carne frágil.

Trocamos o sagrado pelo comercial...
ELE trocou o templo celestial pelo madeiro.

Trocamos o sacrifício pelo entretenimento...
ELE trocou o espetáculo dos anjos pelo silêncio da cruz.

Vendemos por 30 moedas de prata...
ELE se entregou por graça imerecida.

Negamos por medo...
ELE confessou por amor.

Gritamos na tempestade...
ELE dormiu tranquilo e em paz.

Queremos o reino sem a cruz...
ELE carregou a cruz para nos dar o reino.

Trocamos a coroa que não murcha por aplausos que evaporam.
Trocamos a herança incorruptível por promoções que enferrujam.
Trocamos o abraço do PAI pelo like anônimo que some em 24 horas.

Transformamos a Páscoa em coelho. O Natal em consumismo. O altar em palco. O púlpito em espetáculo. A Ceia do SENHOR em selfie. A oração em mantra de autoajuda.

Preferimos igrejas climatizadas ao Getsêmani.
Preferimos mensagens motivacionais ao Gólgota.

'Que aproveita ao homem ganhar o mundo inteiro e perder a sua alma?' (Marcos 8:36)

Alguém ainda está vendendo o MESTRE por trinta moedas. Só que hoje as moedas têm outros nomes: Sucesso. Seguidores. Prestígio. Conforto. Prazer. Autonomia.

Alguém ainda está dormindo enquanto a tempestade ruge.
Alguém ainda está negando enquanto o galo canta.

E JESUS pergunta: 'Ainda que todos te neguem, tu Me negarás também?'

'SENHOR, para quem iremos nós? TU tens as palavras da vida eterna.' (João 6:68)"`
          },
          {
            character: "VENDEDORA",
            direction: "Fala para si mesma, quase sussurrando",
            text: `"Uma vez por ano... comprar, embrulhar, entregar... e no ano que vem, tudo de novo. Ovos de Páscoa, a gente come... mas e o vazio? O vazio fica. E o engano também."`
          },
          {
            character: "VENDEDORA",
            direction: "Senta pesadamente na caixa, cansada.",
            text: `"Papai sempre dizia que a Páscoa era diferente... que era sobre um CORDEIRO, não um coelho... sobre liberdade, não chocolate..."`
          },
          {
            character: "VENDEDORA",
            direction: "Pausa longa. Reflete.",
            text: `"Talvez vocês conheçam a PÁSCOA só como feriado, ovo de chocolate, coelho... Mas hoje, nesta praça, nós vamos lembrar: EM MEMÓRIA DE JESUS. Porque a verdadeira Páscoa fala de SANGUE, de CRUZ, de PERDÃO, de salvação e, consequentemente, de uma nova vida em CRISTO JESUS.

Talvez alguém aqui pense: 'Eu já sei essa história.'

Mas eu quero desafiar você: hoje, venha não somente conhecer, mas cumprir o que JESUS falou:

'FAZEI ISTO EM MEMÓRIA DE MIM.' (Lucas 22:19; 1 Coríntios 11:24-25)

Não é memória fria; é um lembrar que queima o coração."`
          },
          {
            character: "VENDEDORA",
            direction: "Pausa dramática. Levanta com determinação nova.",
            text: `"E... pensando bem... Chega! Pra mim, chega. Hoje não vou vender ilusão! Hoje vou contar a VERDADEIRA história!"`
          },
          {
            character: "VENDEDORA / NARRADOR",
            direction: "Com um movimento decidido, joga a caixa de ovos de lado. De dentro, tira uma capa simples e a veste, transformando-se no NARRADOR. Postura ereta e solene.",
            text: `"E a verdadeira história começa assim..."`
          },
        ],
      },
      {
        id: "ato1-cena4",
        title: "Cena 4: O Sinal do Cântaro",
        direction: "Transição de luz. A barraca de ovos desaparece ou é coberta por pano neutro. O cenário se transforma numa rua simples de Jerusalém. PEDRO e JOÃO entram, vestidos com túnicas.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Para o público, enquanto Pedro e João caminham",
            text: `"Vamos assistir à última festa da Páscoa para o Mestre. Há um perigo cercando JESUS — os fariseus, completamente perdidos e desacreditando do jovem Rabi da Galileia, porque ELE os deixa totalmente desnorteados. Tamanha é a força da sua doutrina, tão grande que atrai multidões. Agora eles vão querer matá-LO de verdade."`
          },
          {
            character: "PEDRO",
            direction: "Olhando a multidão imaginária, preocupado",
            text: `"João, onde será que vamos preparar a Páscoa? A cidade está cheia de peregrinos!"`
          },
          {
            character: "JOÃO",
            direction: "Confiante",
            text: `"Não se preocupe, Pedro. JESUS disse que encontraríamos um sinal..."`
          },
          {
            character: "PEDRO",
            direction: "Sussurrando, tocando no braço de João",
            text: `"João! Olha! Um homem... com um cântaro de água!"`
          },
          {
            character: "JOÃO",
            direction: "Maravilhado",
            text: `"Esse é o sinal que o MESTRE falou! Vamos segui-lo!"`
          },
          {
            character: "NARRADOR",
            direction: "Enquanto Pedro e João se aproximam da porta",
            text: `"Vejam este homem anônimo. Ele não é apóstolo, profeta ou herói — é um comum, cumprindo seu papel exato no plano soberano de DEUS. Servo silencioso do propósito divino. Ele carrega água para a purificação ritual da Páscoa, mas sem saber ecoa o que JESUS fará em breve: lavar os pés dos discípulos com água. E como ele 'sai ao encontro' dos discípulos, simboliza o povo preparado por DEUS para receber CRISTO."`
          },
          {
            character: "PEDRO",
            text: `"Shalom...?"`
          },
          {
            character: "JOÃO",
            direction: "Respeitosamente",
            text: `"O MESTRE nos mandou perguntar: Onde está o aposento em que ELE há de comer a Páscoa com os seus discípulos?"`
          },
          {
            character: "DONO DA CASA",
            direction: "Sorri sabiamente, como se já esperasse por eles",
            text: `"Tudo está preparado. Entrem, por favor."`
          },
          {
            character: "PEDRO",
            direction: "Admirado, andando devagar",
            text: `"Tudo... exatamente como ELE disse!"`
          },
          {
            character: "JOÃO",
            direction: "Tocando a mesa, em tom de reflexão",
            text: `"É impressionante... é como se este lugar já estivesse preparado para este momento desde o princípio do mundo."`
          },
        ],
      },
      {
        id: "ato1-cena5",
        title: "Cena 5: As Mulheres Preparam a Mesa",
        direction: "Enquanto PEDRO e JOÃO ajeitam os últimos detalhes, entram MARIA, MARTA e a MULHER JOVEM. Elas trazem utensílios, pães e ervas.",
        dialogues: [
          {
            character: "MARIA",
            direction: "Voz idosa, cheia de fé",
            text: `"Filhos, ponham o pão ázimo aqui, as ervas ali. Esta não é uma Páscoa qualquer — sinto o ESPÍRITO SANTO pairando."`
          },
          {
            character: "MARTA",
            direction: "Prática, organizando tudo",
            text: `"Maria, foca! JESUS vem com os doze. O cálice tem que estar limpo, o cordeiro quente. ELE merece o melhor."`
          },
          {
            character: "MULHER JOVEM",
            direction: "Parando um instante, com os olhos brilhando",
            text: `"Eu ouvi o MESTRE falar de um novo êxodo... não do Egito, mas do pecado. Meu coração queima só de pensar."`
          },
        ],
        narratorDirection: "Elas terminam de arrumar a mesa e saem discretamente. A luz no cenáculo fica mais quente, dourada, criando atmosfera de reverência e mistério.",
      },
      {
        id: "ato1-cena6",
        title: 'Cena 6: Ministração — "Quem é Esse?"',
        direction: "O NARRADOR caminha para o centro do palco, próximo ao cenáculo.",
        dialogues: [
          {
            character: "NARRADOR",
            text: `"E agora, nesta sala preparada, algo eterno está para acontecer. Não é um simples jantar entre amigos. É o momento em que a eternidade toca o tempo. O instante em que DEUS estabelece uma NOVA ALIANÇA com a humanidade.

Enquanto os discípulos se reúnem ao redor da mesa, uma pergunta paira no ar: QUEM É Esse? Esse que conhece o futuro? Que tem um aposento preparado? Que transforma água em vinho, acalma tempestades, cura enfermos e lê os corações?

Na próxima música, vamos contemplar essa pergunta. Vamos nos juntar a esses discípulos ao redor da mesa e perguntar com eles: QUEM É ESSE?"`
          },
        ],
        music: {
          number: 1,
          title: "QUEM É ESSE",
          artist: "Juliane Souza",
          direction: "Coral e/ou solista. Durante a música, JESUS entra no cenáculo. Sua entrada é simples, mas há autoridade nela. Os discípulos O recebem com reverência. Eles se sentam ao redor da mesa. JESUS olha para cada um com amor profundo. Ao final, todos estão em silêncio reverente.",
        },
      },
    ],
  },
  {
    number: 2,
    title: "ATO II",
    subtitle: "A CEIA",
    icon: "🍞",
    scenes: [
      {
        id: "ato2-cena1",
        title: "Cena 1: Jesus Abre a Ceia",
        direction: "O cenáculo está completamente preparado. Iluminação quente, de lamparinas. Os doze discípulos estão sentados ao redor da mesa. JESUS está no centro. Há um silêncio carregado de significado.",
        dialogues: [
          {
            character: "JESUS",
            direction: "Ergue-se. Voz solene, mas cheia de amor. Olha para cada rosto.",
            text: `"Com ardente anelo tenho desejado comer convosco esta Páscoa, antes do meu padecer." (Lucas 22:15)

"Amados, esta é a Páscoa que há muito desejei celebrar convosco. A Páscoa do meu PAI. Mas esta... será diferente."`
          },
          {
            character: "TOMÉ",
            direction: "Inquieto",
            text: `"Diferente, MESTRE? Como assim? Seguimos todos os rituais..."`
          },
          {
            character: "JESUS",
            direction: "Interrompe com suavidade",
            text: `"Porque nesta Páscoa, o CORDEIRO não será apenas um animal. Será EU MESMO."`
          },
        ],
        narratorDirection: "Um silêncio pesado cai. Os discípulos trocam olhares confusos.",
      },
      {
        id: "ato2-cena2",
        title: "Cena 2: O Lava-Pés",
        direction: "Antes de partir o pão, JESUS faz algo que ninguém esperava. Levanta-se da mesa, tira a capa, pega uma bacia com água e uma toalha, e ajoelha-se diante de PEDRO.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Em voz baixa, para o público",
            text: `"Antes de partir o pão, JESUS fez algo que ninguém esperava. O MESTRE se levantou como Servo."`
          },
          {
            character: "PEDRO",
            direction: "Recuando, chocado",
            text: `"SENHOR... o SENHOR vai lavar os meus pés? Isso não faz sentido! O SENHOR é o MESTRE!"`
          },
          {
            character: "JESUS",
            direction: "Com mansidão",
            text: `"O que eu faço agora, tu não o entendes; porém o entenderás depois." (João 13:7)`
          },
          {
            character: "PEDRO",
            direction: "Resistindo",
            text: `"Nunca me lavarás os pés!"`
          },
          {
            character: "JESUS",
            direction: "Firme, mas amoroso",
            text: `"Se eu não te lavar, não tens parte comigo." (João 13:8)`
          },
          {
            character: "PEDRO",
            direction: "Impulsivo, mudando completamente",
            text: `"Então, SENHOR, não só os pés... mas também as mãos e a cabeça!"`
          },
          {
            character: "JESUS",
            direction: "Levantando-se, revestindo-se, voltando à mesa",
            text: `"Vós me chamais Mestre e Senhor, e dizeis bem, porque EU o sou. Ora, se EU, SENHOR e MESTRE, vos lavei os pés, vós deveis também lavar os pés uns dos outros. Porque EU vos dei o exemplo, para que, como EU vos fiz, façais vós também." (João 13:13-15)

"No meu Reino, grande não é quem é servido, mas quem serve."`
          },
        ],
        narratorDirection: "JESUS sorri. Lava os pés de Pedro. Depois se levanta e passa a lavar os pés de cada discípulo, um por um. Quando chega em Judas, há um momento de tensão — mas JESUS lava seus pés também, com o mesmo amor. Silêncio profundo. Os discípulos se entreolham, envergonhados e comovidos.",
        music: {
          number: 2,
          title: "COROAS",
          artist: "Sarah Oliveira",
          direction: "Durante a música, os discípulos meditam sobre o que acabaram de presenciar. Alguns olham para os próprios pés lavados. Outros olham para JESUS com um amor novo. A luz é suave, íntima.",
        },
      },
      {
        id: "ato2-cena3",
        title: 'Cena 3: O Pão Partido — "Isto é o Meu Corpo"',
        direction: "JESUS pega um pão ázimo, inteiro. Segura-o como algo precioso.",
        dialogues: [
          {
            character: "JESUS",
            text: `"Este pão... sem fermento... puro... como EU SOU."`
          },
          {
            character: "JESUS",
            direction: "Ora silenciosamente, olhos fechados. Então, com um movimento deliberado, PARTE o pão. O som ecoa no silêncio. Com voz quebrada pela emoção.",
            text: `"Tomai... comei... ISTO É O MEU CORPO." (Mateus 26:26)`
          },
          {
            character: "JESUS",
            direction: "Enquanto passa os pedaços:",
            text: `"Meu corpo... que será PARTIDO por vós. Machucado. Ferido. Açoitado. Crucificado. ENTREGUE.

Eu vou colocar o MEU corpo no lugar do de vocês. Esse corpo vai ser rasgado, moído, cuspido, pregado, para que o de vocês seja curado, perdoado, ressuscitado.

E não é 'tirado' de mim. É DADO. Eu estou ME entregando. Ninguém está me arrancando. EU ME DOO por amor a vocês.

Eu sei para QUEM estou me entregando — por traidores, fracos, medrosos, incrédulos, mentirosos, desobedientes. Mas mesmo assim EU DOU.

FAZEI ISTO EM MEMÓRIA DE MIM. Cada vez que partirem esse pão, sintam de novo o peso do MEU amor, o custo do MEU sacrifício. Não façam isso como ritual; façam como reencontro com aquilo que EU fiz na cruz."`
          },
          {
            character: "PEDRO",
            direction: "Segurando o pão, voz trêmula",
            text: `"SENHOR, quando o SENHOR fala de padecer, meu coração se aperta. Eu queria poder te defender com espada, com força, com tudo o que eu sou. Mas aqui, diante deste pão e deste cálice, entendo que o verdadeiro poder não é o da espada, é o da entrega. Ainda que eu tropece, ainda que eu te negue por fraqueza, eu sei que o SENHOR está orando por mim, para que a minha fé não desfaleça. Nesta mesa, eu aprendo: não sou o herói da história. O SENHOR é."`
          },
          {
            character: "JOÃO",
            direction: "O mais jovem, com lágrimas",
            text: `"SENHOR, eu me recosto ao TEU lado e sinto que esta noite é diferente. Há dor no TEU olhar, mas também uma paz que o mundo não conhece. Quando o SENHOR parte o pão e diz: 'Isto é o meu corpo', eu vejo amor sendo rasgado por nós. Não quero que TEU corpo seja partido, JESUS! Não consigo nem imaginar!"`
          },
          {
            character: "TIAGO",
            direction: "Filho de Zebedeu, cabeça baixa",
            text: `"SENHOR, tantas vezes eu quis o lugar de destaque, estar mais perto, ser visto, ser reconhecido. Mas, ao ver o SENHOR ajoelhado lavando nossos pés, entendo que grandeza no TEU Reino é serviço, é humildade, é descer."`
          },
          {
            character: "ANDRÉ",
            direction: "Olhando o pão em suas mãos",
            text: `"SENHOR, eu sempre gostei de trazer pessoas até TI, apresentar irmãos, apontar o caminho. Hoje, sentado à mesa, entendo que esta Ceia também é um convite. Então cada vez que partirmos o pão... será lembrança... memorial... de TUA ENTREGA?"`
          },
          {
            character: "JESUS",
            direction: "Assente com a cabeça",
            text: `"FAZEI ISTO EM MEMÓRIA DE MIM."`
          },
          {
            character: "FILIPE",
            direction: "Sussurrando, para Mateus",
            text: `"Nova Aliança? Como a de Moisés no Sinai?"`
          },
          {
            character: "BARTOLOMEU",
            direction: "Sincero, comovido",
            text: `"SENHOR, um dia eu disse: 'Pode vir alguma coisa boa de Nazaré?'... e o SENHOR viu a verdade do meu coração. Hoje, diante deste pão e deste cálice, eu confesso: de Nazaré veio o melhor de DEUS para nós. Pão partido por MIM? Por nós? Por que, SENHOR? Não somos dignos!"`
          },
          {
            character: "JESUS",
            direction: "Com ternura",
            text: `"Ninguém é digno, Bartolomeu. Por isso EU me torno digno por vós."`
          },
        ],
      },
      {
        id: "ato2-cena4",
        title: 'Cena 4: O Cálice — "Isto é o Meu Sangue"',
        direction: "JESUS pega o cálice de vinho. Suas mãos são firmes, mas há dor em seus olhos.",
        dialogues: [
          {
            character: "JESUS",
            text: `"Este cálice... o cálice da Nova Aliança..."`
          },
          {
            character: "JESUS",
            direction: "Respondendo a Filipe",
            text: `"Mas esta será escrita não em pedras... mas em CORAÇÕES. Não com letras... mas com SANGUE."`
          },
          {
            character: "JESUS",
            direction: "Ergue o cálice. O vinho brilha à luz das lamparinas. Voz profunda, solene.",
            text: `"Bebei dele todos vós. Porque ISTO É O MEU SANGUE, o sangue da NOVA ALIANÇA, derramado em favor de muitos, para remissão de pecados." (Mateus 26:27-28)

"Meu sangue... que será DERRAMADO. Vertido. Escorrido. ENTREGUE até a última gota."`
          },
          {
            character: "MATEUS",
            direction: "O ex-cobrador de impostos, comovido",
            text: `"Sangue da Nova Aliança... Sangue que PERDOA... como meu sangue de cobrador nunca poderia fazer..."`
          },
          {
            character: "TOMÉ",
            direction: "Comovido, apesar do ceticismo",
            text: `"Este vinho... é doce e amargo ao mesmo tempo. Como amor e sofrimento misturados."`
          },
          {
            character: "TIAGO (filho de Alfeu)",
            direction: "Voz tímida, mas firme",
            text: `"SENHOR, eu sou pouco conhecido, quase não tenho meu nome citado. Mas, mesmo assim, o SENHOR me chama para a mesma mesa, para o mesmo pão, para o mesmo cálice."`
          },
          {
            character: "SIMÃO ZELOTE",
            direction: "O ex-revolucionário",
            text: `"Eu que lutei com espadas... e TU vens entregar TEU SANGUE sem lutar? É isso o poder do REINO?"`
          },
          {
            character: "JESUS",
            direction: "Olhando para Simão",
            text: `"Meu Reino não é deste mundo. Se fosse, meus servos pelejariam. Mas meu Reino é de ENTREGA, não de tomada."`
          },
          {
            character: "TADEU",
            direction: "Timidamente",
            text: `"SENHOR, em meu coração eu sempre quis perguntar: 'Como te manifestarás a nós, e não ao mundo?' E agora, para remissão de pecados... então todos os nossos erros... são cobertos por este SANGUE?"`
          },
          {
            character: "JESUS",
            direction: "Com segurança absoluta",
            text: `"Onde o pecado abundou, superabundou a graça!" (Romanos 5:20)`
          },
        ],
      },
      {
        id: "ato2-cena5",
        title: 'Cena 5: A Traição — "Um de Vós Me Trairá"',
        direction: "JESUS coloca o cálice vazio na mesa. Seu rosto fica sério.",
        dialogues: [
          {
            character: "JESUS",
            direction: "Olhando para todos",
            text: `"Em verdade vos digo: um de vós me trairá."`
          },
          {
            character: "DISCÍPULOS",
            direction: "Falando ao mesmo tempo",
            text: `"Trair? Como assim?"
"Sou eu, SENHOR?"
"Não pode ser!"
"Quem seria capaz?"`
          },
          {
            character: "PEDRO",
            direction: "Impulsivo, para João",
            text: `"Pergunta a ELE quem é!"`
          },
          {
            character: "JOÃO",
            direction: "Recostado no peito de JESUS, sussurra",
            text: `"SENHOR, quem é?"`
          },
          {
            character: "JESUS",
            direction: "Voz baixa, mas clara",
            text: `"É aquele a quem EU der o pedaço de pão molhado."`
          },
          {
            character: "JUDAS ISCARIOTES",
            direction: "Voz fria",
            text: `"Sou eu, Rabi?"`
          },
          {
            character: "JESUS",
            direction: "Olhando-o com amor trágico",
            text: `"Tu o disseste. O que tens a fazer, faze-o depressa."`
          },
          {
            character: "JUDAS ISCARIOTES",
            direction: "Revoltado, sem remorso",
            text: `"Chega de conversa fiada sobre pão partido e sangue derramado! Eu dei três anos da minha vida pra isso e o que tenho? Promessas vazias enquanto o povo geme sob Roma! Alguém tem que forçar a mão dessa revolução — e se o MESTRE não vai, eu vou. Isso não é traição, é salvação pros que têm coragem de lutar de verdade."`
          },
        ],
        narratorDirection: "Suas moedas tilintam. Sai rapidamente. A porta bate. Silêncio mortal.",
      },
      {
        id: "ato2-cena6",
        title: "Cena 6: Ensinamentos Finais",
        dialogues: [
          {
            character: "JESUS",
            direction: "Após um longo silêncio",
            text: `"Não se perturbe o vosso coração. Vou preparar-vos lugar."`
          },
          {
            character: "TOMÉ",
            direction: "Desesperado",
            text: `"Não sabemos para onde vais! Como saber o caminho?"`
          },
          {
            character: "JESUS",
            direction: "Com paz sobrenatural",
            text: `"EU SOU o CAMINHO, e a VERDADE, e a VIDA; ninguém vem ao PAI senão por mim." (João 14:6)`
          },
          {
            character: "FILIPE",
            direction: "Quase suplicando",
            text: `"SENHOR, mostra-nos o PAI, e isso nos basta."`
          },
          {
            character: "JESUS",
            direction: "Com suave reprovação",
            text: `"Há tanto tempo estou convosco, e não me tendes conhecido, Filipe? Quem me vê a mim vê o PAI." (João 14:9)`
          },
          {
            character: "JESUS",
            direction: "A todos, com intensidade crescente",
            text: `"Se me amais, guardareis os meus mandamentos. E rogarei ao PAI, e ELE vos dará outro CONSOLADOR, para que fique convosco para sempre, o ESPÍRITO DA VERDADE." (João 14:15-17)

"Ninguém tem maior amor do que este: de dar alguém a própria vida pelos seus amigos. Vós sois meus amigos." (João 15:13)

"Um novo mandamento vos dou: Que vos ameis uns aos outros; como EU vos amei a vós, que também vós vos ameis uns aos outros. Nisto conhecerão todos que sois meus discípulos: se tiverdes amor uns aos outros." (João 13:34-35)`
          },
        ],
      },
      {
        id: "ato2-cena7",
        title: "Cena 7: Profecia sobre Pedro",
        dialogues: [
          {
            character: "PEDRO",
            direction: "Explodindo em lealdade",
            text: `"SENHOR, estou pronto a ir contigo tanto para a prisão como para a morte!"`
          },
          {
            character: "JESUS",
            direction: "Olhando Pedro com amor doloroso",
            text: `"Pedro, antes que o galo cante hoje, três vezes me negarás que me conheces."`
          },
          {
            character: "PEDRO",
            direction: "Chocado",
            text: `"Ainda que me seja necessário morrer contigo, de modo nenhum te negarei!"`
          },
          {
            character: "JESUS",
            direction: "Suavemente",
            text: `"Orai, para que não entreis em tentação. O espírito, na verdade, está pronto, mas a carne é fraca." (Mateus 26:41)`
          },
        ],
      },
      {
        id: "ato2-cena8",
        title: "Cena 8: Palavra para a Igreja Hoje",
        direction: "Os personagens se dirigem diretamente ao público. A quarta parede se rompe.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Entrando lentamente",
            text: `"Naquela noite, JESUS não falou só com os discípulos daquele tempo. ELE falava também conosco, hoje, aqui, nesta Páscoa."`
          },
          {
            character: "JESUS",
            direction: "Olhando diretamente para o público",
            text: `"Fiz isto por vocês. O meu corpo foi partido por amor, e o meu sangue derramado para perdão dos pecados. Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei." (Mateus 11:28)`
          },
          {
            character: "PEDRO",
            direction: "Para o público",
            text: `"Igreja, essa mesa nos chama à gratidão, ao arrependimento e à esperança. Não é um ritual vazio; é um encontro com o CORDEIRO DE DEUS."`
          },
          {
            character: "JOÃO",
            direction: "Com ternura",
            text: `"Nesta Páscoa, lembra: ELE te ama até o fim. Se você se sente sujo, distante, ELE ainda hoje quer lavar os seus pés e o seu coração."`
          },
        ],
        narratorDirection: "Pausa. A quarta parede se fecha. Os personagens voltam à cena.",
      },
      {
        id: "ato2-cena9",
        title: 'Cena 9: Ministração — "A Cruz Era Para Mim"',
        direction: "O NARRADOR entra no centro. Os discípulos e JESUS ficam congelados, como um quadro vivo.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Com voz emocionada",
            text: `"E aqui, nesta sala simples, acontece a maior revolução da história. Não com armas, mas com ENTREGA. Não com gritos, mas com SILÊNCIO que fala mais alto que trovões.

JESUS acabou de dizer: 'ISTO É O MEU CORPO... ISTO É O MEU SANGUE'. ELE não disse: 'Isto REPRESENTA'. Disse: 'ISTO É'. Porque na economia divina, quando DEUS declara algo, AQUILO SE TORNA.

E o mais chocante: ELE sabia que seria traído. Sabia que seria negado. Sabia que seria abandonado. E mesmo assim... ENTREGOU-SE.

Para Judas, que O venderia por trinta moedas...
Para Pedro, que O negaria três vezes...
Para os discípulos, que fugiriam com medo...
Para nós, que ainda hoje O traímos com nossos pecados...

ELE disse: 'ISTO É O MEU CORPO... ENTREGUE POR VÓS'.

E agora, quando ouvirmos esta próxima música, vamos entender algo profundo: A CRUZ NÃO FOI UM ACIDENTE. FOI UMA ENTREGA. A cruz não era apenas para ELE... ERA PARA MIM. Para você. Para cada um de nós.

Porque cada prego foi pregado com nosso nome. Cada gota de sangue tinha nossa identidade. Cada golpe carregava nossas culpas.

Ouçam e deixem que estas palavras entrem em seus corações: A CRUZ... ERA PARA MIM."`
          },
          {
            character: "NARRADOR",
            direction: "Voz poética, sob a música",
            text: `"Da Galileia ao Gólgota, ELE caminhou conosco. ELE amou, sorriu e chorou nossas lágrimas. Começou com um casamento, transformando água em vinho. Depois falou da sua paixão pela casa do seu PAI.

Nunca. Nunca um homem como ESTE andou sobre a Terra. Era lindo ver ELE se molhando na chuva que ELE mesmo fez. Olhando a luz que ELE mesmo criou. E naquele dia no mar, acalmando a tempestade — foi demais, não foi?

Sarou enfermos, ressuscitou mortos. Sentiu fome, mas alimentou multidões. Sentiu a dor da morte. Sofreu. Falou de vida ao voltar da morte."`
          },
        ],
        music: {
          number: 3,
          title: "A CRUZ ERA PARA MIM",
          artist: "Pedro Henrique",
          direction: "A música começa com piano suave. No clímax da música, JESUS se levanta lentamente. Sua silhueta se projeta na parede como uma cruz. ELE se dirige para a saída. Olha para trás uma última vez. Seus olhos dizem: \"É hora.\" Sai. Os discípulos ficam sozinhos. Silêncio.",
        },
      },
    ],
  },
  {
    number: 3,
    title: "ATO III",
    subtitle: "A PAIXÃO",
    icon: "✝️",
    scenes: [
      {
        id: "ato3-cena1",
        title: "Cena 1: Getsêmani — A Agonia da Entrega",
        direction: "Transição suave. As luzes do cenáculo escurecem. Som de vento noturno. No centro do palco, oliveiras de tecido e sombras projetadas. JESUS entra lentamente, arrastando os pés. Rosto pálido, suado. PEDRO, TIAGO e JOÃO O seguem, sonolentos.",
        dialogues: [
          {
            character: "JESUS",
            direction: "Voz abatida",
            text: `"Ficai aqui, enquanto EU vou ali orar. Vigiai comigo."`
          },
          {
            character: "JESUS",
            direction: "Grito silencioso, quase sussurrado",
            text: `"Meu PAI, se é possível, passa de mim este cálice!" (Mateus 26:39)`
          },
          {
            character: "JESUS",
            direction: "Mais calmo, resignado",
            text: `"Todavia... não seja como EU quero... mas como TU queres."`
          },
          {
            character: "JESUS",
            direction: "Com doce reprovação",
            text: `"Pedro... assim não pudeste vigiar uma hora? Vigiai e orai, para que não entreis em tentação; o espírito, na verdade, está pronto, mas a carne é fraca." (Mateus 26:40-41)`
          },
          {
            character: "JESUS",
            text: `"Meu PAI... se não pode passar de mim este cálice... se devo bebê-lo... SEJA FEITA A TUA VONTADE."`
          },
        ],
        narratorDirection: "JESUS ora mais duas vezes. Cada vez a agonia aumenta. Na terceira vez, gota de sangue cai de sua testa, iluminada.",
      },
      {
        id: "ato3-cena2",
        title: "Cena 2: O Beijo da Traição",
        direction: "Som de marcha de soldados à distância. Tochas se aproximam.",
        dialogues: [
          {
            character: "JUDAS",
            direction: "Entrando à frente dos soldados",
            text: `"A quem eu beijar, esse é; prendei-o."`
          },
          {
            character: "JESUS",
            direction: "Voz triste",
            text: `"Judas, com um beijo trais o FILHO DO HOMEM?" (Lucas 22:48)`
          },
          {
            character: "PEDRO",
            direction: "Impulsivo, sacando uma espada",
            text: `"Não, SENHOR!"`
          },
          {
            character: "JESUS",
            direction: "Imediatamente",
            text: `"Pedro, embainha a tua espada! Porventura, não hei de beber o cálice que o PAI me deu?" (João 18:11)`
          },
          {
            character: "JESUS",
            direction: "Aos soldados",
            text: `"Se é a mim que buscais, deixai ir estes." (João 18:8)`
          },
        ],
        narratorDirection: "Judas se aproxima. O beijo é longo, doloroso. JESUS o olha nos olhos. JESUS toca a orelha de Malco — cura instantânea. Os discípulos fogem. PEDRO fica à distância. JESUS é algemado. A luz O segue enquanto é levado.",
      },
      {
        id: "ato3-cena3",
        title: "Cena 3: Os Julgamentos — Flashes",
        direction: "Cenas rápidas, como flashes. Música de fundo tensa.",
        dialogues: [
          {
            character: "ANÁS E CAIFÁS",
            text: `"És tu o CRISTO?"`
          },
          {
            character: "JESUS",
            text: `"EU SOU. E vereis o FILHO DO HOMEM assentado à direita do Poder e vindo sobre as nuvens do céu." (Marcos 14:62)`
          },
          {
            character: "PILATOS",
            text: `"És tu o REI dos judeus?"`
          },
          {
            character: "JESUS",
            text: `"Tu o dizes." (Mateus 27:11)`
          },
          {
            character: "HERODES",
            direction: "Risos, zombarias.",
            text: ``
          },
          {
            character: "MULTIDÃO",
            text: `"CRUCIFICA-O! CRUCIFICA-O! Solta-nos Barrabás!"`
          },
          {
            character: "PILATOS",
            direction: "Lavando as mãos",
            text: `"Estou inocente do sangue deste justo."`
          },
          {
            character: "MULTIDÃO",
            text: `"O seu sangue caia sobre nós e sobre nossos filhos!" (Mateus 27:25)`
          },
        ],
        narratorDirection: "Ao final, JESUS está coberto de sangue, coroa de espinhos, manto rasgado.",
      },
      {
        id: "ato3-cena4",
        title: "Cena 4: Via Dolorosa",
        direction: "Luz forte no centro. JESUS carrega uma cruz de madeira pesada. Cai sob o peso. Soldados O obrigam a levantar. SIMÃO DE CIRENE é arrastado do público para ajudar. Mulheres choram à beira do caminho.",
        dialogues: [
          {
            character: "MULHERES DE JERUSALÉM",
            direction: "Chorando",
            text: `"SENHOR... SENHOR..."`
          },
          {
            character: "JESUS",
            direction: "Parando, ofegante",
            text: `"Filhas de Jerusalém, não choreis por mim; chorai antes por vós mesmas e por vossos filhos." (Lucas 23:28)`
          },
        ],
        narratorDirection: "Continuam a caminhada. Chegam ao Gólgota. A cruz é jogada no chão. Som de martelo ecoa no silêncio.",
      },
      {
        id: "ato3-cena5",
        title: 'Cena 5: Ministração — "O Rosto de Cristo"',
        direction: "O NARRADOR entra. JESUS está deitado sobre a cruz, pronto para ser pregado. Tudo congela.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Voz embargada",
            text: `"Agora, diante deste momento... o que podemos dizer? Como descrever o indescritível? Como narrar o inarrável?

Há um hino que diz: 'Há um ROSTO que contemplo com prazer, é o ROSTO DO MEU SALVADOR'. Mas olhem para este ROSTO agora. Inchado pelos golpes. Sangrento pelos espinhos. Sujo pelo cuspe dos zombadores.

Este é o ROSTO DE CRISTO. Não o rosto dos vitrais bonitos. Não o rosto das pinturas romantizadas. É o ROSTO DO SERVO SOFREDOR de Isaías 53: 'Desprezado, e o mais rejeitado entre os homens; homem de dores, e experimentado nos trabalhos; e, como um de quem os homens escondiam o rosto, era desprezado, e não fizemos dele caso algum.'

Este ROSTO... olhou para:
Judas no beijo da traição.
Pedro na negação.
Pilatos na covardia.
Os soldados na crueldade.
A multidão na ingratidão.

E agora olha para... VOCÊ. Sim, você na plateia. Seus pecados também O pregaram ali. Suas falhas também O feriram. Suas indiferenças também O crucificaram.

Mas neste ROSTO deformado... há uma beleza sobrenatural. Porque nele vemos o ROSTO DO AMOR QUE NÃO DESISTE. Do AMOR QUE ENTREGA TUDO.

Enquanto ouvimos esta música... olhem para este ROSTO. E deixem-se perguntar: QUE AMOR É ESTE QUE MORRE POR QUEM O MATA?"`
          },
        ],
        music: {
          number: 4,
          title: "O ROSTO DE CRISTO",
          artist: "Amanda Vanessa",
          direction: 'Alternativa: "Rosa Vermelha". Durante a música: os pregos são cravados — JESUS não grita, apenas um gemido profundo. A cruz é erguida. JESUS está pendurado. Soldados lançam sortes sobre suas vestes. Placa: "JESUS NAZARENO, REI DOS JUDEUS". Zombadores passam: "Salvou os outros, a si mesmo não pode salvar!" Dois ladrões: um blasfema, outro crê.',
        },
      },
      {
        id: "ato3-cena6",
        title: "Cena 6: As Sete Palavras na Cruz",
        dialogues: [
          {
            character: "JESUS",
            direction: "Voz rouca, mas clara",
            text: `"PAI, PERDOA-LHES, PORQUE NÃO SABEM O QUE FAZEM." (Lucas 23:34)`
          },
          {
            character: "JESUS",
            direction: "Para o ladrão arrependido",
            text: `"Em verdade te digo que hoje estarás comigo no paraíso." (Lucas 23:43)`
          },
          {
            character: "JESUS",
            direction: "Para Maria e João",
            text: `"Mulher, eis aí teu filho. Filho, eis aí tua mãe." (João 19:26-27)`
          },
          {
            character: "JESUS",
            direction: "Grito de abandono",
            text: `"ELI, ELI, LAMÁ SABACTÂNI? DEUS MEU, DEUS MEU, POR QUE ME DESAMPARASTE?" (Mateus 27:46)`
          },
          {
            character: "JESUS",
            text: `"Tenho sede." (João 19:28)`
          },
          {
            character: "JESUS",
            direction: "Voz triunfante, que rasga o céu",
            text: `"ESTÁ CONSUMADO!" (João 19:30)`
          },
          {
            character: "JESUS",
            direction: "Sussurro de rendição",
            text: `"PAI, NAS TUAS MÃOS ENTREGO O MEU ESPÍRITO." (Lucas 23:46)`
          },
        ],
        narratorDirection: "JESUS inclina a cabeça. Morre. Silêncio total por 10 segundos.",
      },
      {
        id: "ato3-cena7",
        title: "Cena 7: A Morte e os Fenômenos",
        direction: "Imediatamente após a morte, três fenômenos: TREVAS — luzes se apagam totalmente. TERREMOTO — som baixo e profundo. VÉU DO TEMPLO RASGANDO — tecido gigante rasga no fundo do palco.",
        dialogues: [
          {
            character: "CENTURIÃO",
            direction: "Caindo de joelhos",
            text: `"Verdadeiramente, este era o FILHO DE DEUS!" (Mateus 27:54)`
          },
        ],
        narratorDirection: "O corpo é tirado da cruz. Envolto em linho. Colocado num túmulo. Pedra rolando. Escuridão.",
      },
      {
        id: "ato3-cena8",
        title: 'Cena 8: Ministração — "Acredito"',
        direction: "O NARRADOR entra, segurando uma pequena cruz de madeira. Luzes voltam suavemente.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Voz transformada — de dor para esperança",
            text: `"E agora... o que resta? Um túmulo fechado? Uma pedra selada? Uma história terminada?

NÃO!

Porque há uma palavra que precisa ser dita agora. Uma palavra que nasce das cinzas da desesperança. Uma palavra que brota do solo do sofrimento. Essa palavra é: ACREDITO.

Os discípulos no cenáculo? Não acreditaram.
As mulheres ao pé da cruz? Não entenderam.
Os religiosos no templo? Não perceberam.

Mas você... você pode acreditar AGORA. Porque a cruz não é o fim. É o COMEÇO. A morte não é a vitória. É a porta.

ACREDITO que aquele corpo partido tem poder para sarar meu corpo doente.
ACREDITO que aquele sangue derramado tem poder para limpar minha alma suja.
ACREDITO que aquela morte voluntária tem poder para dar-me vida eterna.
ACREDITO que aquele túmulo selado... NÃO VAI FICAR FECHADO!

Enquanto ouvimos 'ACREDITO'... deixe essa fé nascer em você. Não a fé que vê e crê. Mas a fé que CRÊ PARA VER. A fé que transforma túmulos em berços de ressurreição!"`
          },
        ],
        music: {
          number: 5,
          title: "ACREDITO",
          artist: "Leandro Gonçalves",
          direction: "O túmulo no palco. Silêncio. Escuridão. No primeiro refrão, uma leve luz começa a brilhar de dentro do túmulo. A pedra começa a tremer. No clímax: A PEDRA ROLA! Luz branca e dourada inunda o palco. O TÚMULO ESTÁ VAZIO! Os lençóis estão lá, mas o corpo não.",
        },
      },
    ],
  },
  {
    number: 4,
    title: "ATO IV",
    subtitle: "A VITÓRIA",
    icon: "👑",
    scenes: [
      {
        id: "ato4-cena1",
        title: "Cena 1: O Túmulo Vazio",
        direction: "Madrugada. Palco escuro. Luz azul-acinzentada ilumina o túmulo. A pedra já foi rolada. Neblina leve sai de dentro dele. MARIA MADALENA entra pelo fundo. Caminha devagar, trazendo especiarias para embalsamar o corpo. Olhos inchados de chorar.",
        dialogues: [
          {
            character: "MARIA MADALENA",
            direction: "Parando ao ver a pedra rolada, deixando cair as especiarias",
            text: `"O túmulo... está aberto? NÃO! Onde... onde O colocaram?"`
          },
          {
            character: "MARIA MADALENA",
            direction: "Desesperada, chorando",
            text: `"Levaram o meu SENHOR e não sei onde O puseram!" (João 20:13)`
          },
          {
            character: "ANJO",
            direction: "Com autoridade e ternura",
            text: `"Mulher, por que choras?"`
          },
          {
            character: "MARIA MADALENA",
            direction: "Sem levantar o rosto",
            text: `"Porque levaram o meu SENHOR..."`
          },
          {
            character: "ANJO",
            direction: "Voz que enche o espaço",
            text: `"Por que buscais entre os mortos AQUELE QUE VIVE?

NÃO ESTÁ AQUI! RESSUSCITOU, conforme o que ELE PRÓPRIO disse!

Vinde! Contemplai o lugar onde o SENHOR jazia! E ide depressa, dizei aos Seus discípulos: ELE RESSUSCITOU DENTRE OS MORTOS!" (Lucas 24:5-6; Mateus 28:6)`
          },
        ],
        narratorDirection: "Cai de joelhos. Uma LUZ BRANCA intensa surge de dentro do túmulo. Um ANJO aparece — figura envolta em luz pura, branca.",
      },
      {
        id: "ato4-cena2",
        title: "Cena 2: Maria Madalena Encontra Jesus",
        direction: "O ANJO se retira. MARIA MADALENA está de pé, tremendo. Atrás dela, uma figura aparece como se emergisse da própria luz. É JESUS. Vestes brancas. As marcas dos pregos são visíveis, mas não sangram — cicatrizes de glória.",
        dialogues: [
          {
            character: "JESUS",
            direction: "Voz gentil, quase um sussurro",
            text: `"Mulher, por que choras? A quem buscas?" (João 20:15)`
          },
          {
            character: "MARIA MADALENA",
            direction: "Pensando ser o jardineiro",
            text: `"Senhor, se tu O tiraste daqui, dize-me onde O puseste, e eu O levarei."`
          },
          {
            character: "JESUS",
            direction: "Chamando-a pelo nome, com amor infinito",
            text: `"MARIA."`
          },
          {
            character: "MARIA MADALENA",
            direction: "Grito de alegria, chorando",
            text: `"RABONI! MESTRE!" (João 20:16)`
          },
          {
            character: "JESUS",
            direction: "Gentilmente",
            text: `"Não me detenhas, porque ainda não subi para o PAI. Mas vai aos meus irmãos e dize-lhes: SUBO para o meu PAI e vosso PAI, para o meu DEUS e vosso DEUS." (João 20:17)`
          },
        ],
        narratorDirection: "Apenas uma palavra. O nome dela. E nessa única palavra, todo o universo muda. MARIA MADALENA reconhece a voz. Olhos se arregalam. Corpo treme. Cai aos pés DELE. MARIA MADALENA levanta-se. Rosto transformado — de pranto em adoração. Sai correndo, cheia de alegria.",
      },
      {
        id: "ato4-cena3",
        title: "Cena 3: Os Discípulos no Cenáculo",
        direction: "O cenáculo novamente. Discípulos reunidos, portas trancadas, medo dos judeus. Atmosfera de derrota. Alguns choram.",
        dialogues: [
          {
            character: "PEDRO",
            direction: "Com culpa esmagadora",
            text: `"Eu O neguei... três vezes... diante de uma fogueira... enquanto ELE morria."`
          },
          {
            character: "JOÃO",
            direction: "Tentando consolar",
            text: `"Pedro, ELE sabia. ELE já tinha dito..."`
          },
          {
            character: "PEDRO",
            text: `"E isso torna tudo pior! ELE sabia que eu falharia... e mesmo assim me amou!"`
          },
          {
            character: "MARIA MADALENA",
            direction: "Quase sem fôlego",
            text: `"ELE VIVE! EU VI O SENHOR! O túmulo está vazio e EU O VI!"`
          },
          {
            character: "TOMÉ",
            direction: "Cético",
            text: `"Madalena... você está em choque. Nós todos vimos ELE morrer."`
          },
          {
            character: "PEDRO",
            text: `"Será possível...?"`
          },
          {
            character: "JESUS",
            direction: "Voz de paz absoluta",
            text: `"PAZ SEJA CONVOSCO." (João 20:19)`
          },
          {
            character: "JESUS",
            direction: "Mostrando as mãos e o lado",
            text: `"Vede as minhas mãos e o meu lado. Sou EU mesmo! Apalpai-me e verificai: um espírito não tem carne nem ossos, como vedes que EU tenho." (Lucas 24:39)`
          },
          {
            character: "JESUS",
            direction: "Soprando sobre eles",
            text: `"Recebei o ESPÍRITO SANTO." (João 20:22)`
          },
        ],
        narratorDirection: "Uma LUZ surge no centro do cenáculo. JESUS SE MATERIALIZA no meio deles. As portas continuam trancadas. Todos recuam, assustados. Alguns gritam. Os discípulos se aproximam, um por um. Tocam as cicatrizes. Choram. Riem. Caem de joelhos.",
      },
      {
        id: "ato4-cena4",
        title: 'Cena 4: Tomé — "Meu Senhor e Meu Deus!"',
        direction: "TOMÉ não estava presente. Os discípulos o encontram.",
        dialogues: [
          {
            character: "PEDRO",
            direction: "Animado",
            text: `"Tomé! ELE apareceu! Vimos o SENHOR!"`
          },
          {
            character: "TIAGO",
            text: `"As marcas dos pregos... as cicatrizes... é ELE, Tomé!"`
          },
          {
            character: "TOMÉ",
            direction: "Firme, incrédulo",
            text: `"Se eu não vir em Suas mãos o sinal dos cravos... se não meter o meu dedo no lugar dos cravos... se não meter a minha mão no Seu lado... DE MANEIRA NENHUMA ACREDITAREI!" (João 20:25)`
          },
          {
            character: "JESUS",
            direction: "Olhando diretamente para TOMÉ",
            text: `"PAZ SEJA CONVOSCO."`
          },
          {
            character: "JESUS",
            direction: "Com autoridade e ternura",
            text: `"Tomé... põe aqui o teu dedo. Examina as minhas mãos. Estende a tua mão e mete-a no meu lado. E NÃO SEJAS INCRÉDULO, MAS CRÊ!" (João 20:27)`
          },
          {
            character: "TOMÉ",
            direction: "Grito de rendição, chorando",
            text: `"MEU SENHOR E MEU DEUS!" (João 20:28)`
          },
          {
            character: "JESUS",
            direction: "Para TOMÉ, mas olhando para o público",
            text: `"Porque me viste, creste? BEM-AVENTURADOS OS QUE NÃO VIRAM... E CRERAM!" (João 20:29)`
          },
        ],
        narratorDirection: "Oito dias depois. Mesmo cenáculo. Portas trancadas. TOMÉ está presente. De repente — a mesma LUZ. JESUS aparece. Caminha até TOMÉ. Estende as mãos perfuradas. TOMÉ não precisa tocar. Basta VER. Suas pernas cedem. Cai de joelhos.",
      },
      {
        id: "ato4-cena5",
        title: "Cena 5: A Grande Comissão",
        direction: "Luz ampla, dourada. Todos os discípulos reunidos. JESUS no centro, glorioso.",
        dialogues: [
          {
            character: "JESUS",
            direction: "Voz que enche o céu e a terra",
            text: `"TODA A AUTORIDADE ME FOI DADA NO CÉU E NA TERRA!" (Mateus 28:18)`
          },
          {
            character: "JESUS",
            direction: "Abrindo os braços, olhando para todos — discípulos e plateia:",
            text: `"PORTANTO, IDE! FAZEI DISCÍPULOS DE TODAS AS NAÇÕES, BATIZANDO-OS EM NOME DO PAI, E DO FILHO, E DO ESPÍRITO SANTO!" (Mateus 28:19)

"ENSINANDO-OS A GUARDAR TODAS AS COISAS QUE VOS TENHO ORDENADO."`
          },
          {
            character: "JESUS",
            direction: "Última frase, olhando para cada rosto",
            text: `"E EIS QUE ESTOU CONVOSCO TODOS OS DIAS... ATÉ A CONSUMAÇÃO DOS SÉCULOS!" (Mateus 28:20)`
          },
        ],
        narratorDirection: "JESUS começa a se elevar lentamente — ou a luz O envolve cada vez mais. A luz O envolve completamente. JESUS desaparece. Discípulos ficam olhando para cima. Silêncio.",
      },
      {
        id: "ato4-cena6",
        title: 'Cena 6: Ministração Final — "Poderosamente Vivo"',
        direction: "O NARRADOR entra. Sua voz agora é de VITÓRIA.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Com poder e alegria",
            text: `"ELE VIVE! A pedra foi rolada! O túmulo está vazio! A morte foi DERROTADA!

Aquele corpo que foi partido na cruz... está INTEIRO. Aquele sangue que foi derramado no Calvário... COMPROU nossa liberdade. Aquela voz que gritou 'ESTÁ CONSUMADO'... agora declara: 'TODA AUTORIDADE ME FOI DADA!'

Os soldados não puderam segurá-LO!
A pedra não pode contê-LO!
A morte não pode retê-LO!
O túmulo não pode aprisioná-LO!

PORQUE ELE É PODEROSAMENTE VIVO!

E esta é a mensagem da Páscoa verdadeira: NÃO celebramos um herói morto. Celebramos um SALVADOR VIVO! NÃO visitamos um túmulo cheio. Adoramos um TRONO OCUPADO!

ELE que morreu por nós... VIVE por nós!
ELE que derramou Seu sangue... INTERCEDE por nós!
ELE que disse 'FAZEI ISTO EM MEMÓRIA DE MIM'... ESTÁ AQUI, AGORA, NESTE LUGAR!

Ouçam esta música... e celebrem com tudo o que há dentro de vocês: NOSSO DEUS É PODEROSAMENTE VIVO!"`
          },
          {
            character: "TODOS",
            direction: "Em uníssono",
            text: `"CRISTO, NOSSO CORDEIRO PASCAL, FOI IMOLADO! MAS ELE RESSUSCITOU!" (1 Coríntios 5:7)

"FAZEI ISTO EM MEMÓRIA DE MIM!"
"FAZEI ISTO EM MEMÓRIA DE MIM!"
"FAZEI ISTO EM MEMÓRIA DE MIM!" (Lucas 22:19)`
          },
        ],
        music: {
          number: 6,
          title: "PODEROSAMENTE VIVO",
          artist: "Sandra Pires",
          direction: 'A música explode. Todos os atores sobem ao palco. JESUS ressuscitado no centro, vestes brancas. Discípulos se posicionam ao redor, formando a imagem da Última Ceia — agora VIVA, GLORIOSA. A VENDEDORA, agora vestida de branco, entra trazendo uma Bíblia em vez de ovos. O NARRADOR se junta ao elenco. Todos cantam juntos — crianças, professores, discípulos, Maria Madalena, o centurião — TODOS.',
        },
        narratorDirection: "A música termina em glória. O NARRADOR levanta a mão, pedindo silêncio. Ainda há algo a ser feito...",
      },
      {
        id: "ato4-cena7",
        title: 'Cena 7: Apelo — "Foi Por Você"',
        direction: "As luzes se suavizam. Iluminação quente. No palco, a cruz vazia. Todos os atores em reverência. O momento muda de celebração para intimidade.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Voz firme, mas amorosa",
            text: `"Agora... chegamos ao momento mais importante desta noite. Não é o fim da peça. É o COMEÇO DA SUA HISTÓRIA.

Esqueça por um momento que você está numa praça. Esqueça que há outras pessoas ao redor. E olhe para aquela cruz vazia ali.

Ela estava cheia há pouco. Havia um corpo nela. Sangue. Pregos. Dor. Mas agora está VAZIA. E sabe por que ela está vazia?"

"Porque AQUELE que estava nela... VENCEU. E tudo o que ELE fez... FOI POR VOCÊ.

Vou dizer algo que precisa entrar no seu coração agora:

ELE tomou a sua VERGONHA... para que você receba a HONRA DELE.
ELE tomou a sua CULPA... para que você receba o PERDÃO DELE.
ELE tomou a sua MORTE... para que você receba a VIDA DELE.
ELE tomou a sua REJEIÇÃO... para que você receba a ACEITAÇÃO DELE.

Tudo isso aconteceu naquela cruz. E aconteceu POR VOCÊ."

"Esta cruz que eu seguro... não tem corpo. Está vazia. E cada uma dessas cruzes tem uma inscrição: FOI POR VOCÊ.

Nós preparamos centenas delas. Uma para cada pessoa que hoje decidir que a cruz de CRISTO não foi em vão.

Talvez você esteja pensando: 'Mas eu não sou digno.'

E você está certo. NINGUÉM É. Nem eu. Nem os atores aqui no palco. Nem os professores. Nem o pastor. NINGUÉM é digno. Mas é exatamente por isso que ELE morreu — porque nós NÃO PODÍAMOS nos salvar sozinhos.

Talvez você pense: 'Preciso me arrumar primeiro. Preciso parar de pecar. Preciso mudar.'

NÃO! Venha como está. Sujo, quebrado, envergonhado — venha. ELE não veio para os saudáveis. Veio para os doentes. Não veio para os justos. Veio para os pecadores.

Talvez você diga: 'Já tentei antes e falhei.'

ELE conhece cada uma das suas quedas. E AMA VOCÊ MESMO ASSIM. O mesmo JESUS que olhou para Pedro após a negação com olhos de amor... olha para você agora com os mesmos olhos.

Não importa sua idade. Criança, adolescente, jovem, adulto, idoso... a cruz foi para TODOS.
Não importa seu passado. A cruz APAGA tudo.
Não importa suas dúvidas. A cruz RESPONDE todas."

"Então eu convido você agora. Quem quer receber uma dessas cruzes? Quem quer dizer para JESUS: 'EU CREIO QUE FOI POR MIM'?

VENHAM. Enquanto essa música toca suavemente... VENHAM.

Traga suas lágrimas. Traga suas dores. Traga seu arrependimento. E leve esta cruz.

Você não precisa ter vergonha. Você não precisa se esconder. Os anjos do céu estão celebrando cada passo que você dá em direção a JESUS agora."`
          },
        ],
        narratorDirection: "Atendentes treinados se posicionam com caixas de cruzes de madeira. Cada cruz traz escrito \"FOI POR VOCÊ\" em caneta dourada. Conforme as pessoas se aproximam, recebem uma cruz e os atendentes oram brevemente com cada uma.",
      },
      {
        id: "ato4-cena8",
        title: "Cena 8: Oração de Entrega",
        direction: "Quando houver pessoas reunidas à frente, o NARRADOR conduz a oração. Todos repetem.",
        dialogues: [
          {
            character: "NARRADOR",
            text: `"Repitam comigo, em voz alta, segurando essa cruz:

JESUS...

EU CREIO QUE TU MORRESTE NA CRUZ POR MIM.

PERDOA OS MEUS PECADOS.

ENTREGO A MINHA VIDA A TI.

SÊ O MEU SENHOR E SALVADOR.

DE HOJE EM DIANTE, EU VIVO POR TI.

EM NOME DE JESUS.

AMÉM!"`
          },
        ],
        narratorDirection: "Aplausos. Abraços. Lágrimas de alegria. Atendentes continuam orando com quem precisa.",
      },
      {
        id: "ato4-cena9",
        title: "Cena 9: Encerramento",
        direction: "Todos retornam aos seus lugares com suas cruzes.",
        dialogues: [
          {
            character: "NARRADOR",
            direction: "Voz emocionada, mas firme",
            text: `"Estas cruzes que vocês seguram... não são apenas madeira. São MEMORIAIS.

Memorial de que HOJE algo mudou.
Memorial de que uma aliança foi feita.
Memorial de que A CRUZ VAZIA GANHOU MAIS UM CORAÇÃO.

Guardem esta cruz. Coloquem em seu quarto. No seu carro. No seu trabalho. Na sua mesa de estudos. E quando olharem para ela, lembrem:

FOI POR VOCÊ.

E agora... VOCÊ VIVE POR ELE."`
          },
          {
            character: "PASTOR",
            text: `"SENHOR DEUS, obrigado. Obrigado pelo TEU corpo partido e pelo TEU sangue derramado. Obrigado por cada vida que foi tocada hoje. Obrigado por cada coração que disse 'SIM'.

Que esta Páscoa reacenda em nós o amor pela TUA cruz, a alegria da TUA salvação e a esperança da TUA volta.

Que cada criança, jovem, homem e mulher aqui presente entenda o valor desta mesa que TU preparaste. Que o sacrifício do CORDEIRO nunca se torne comum em nossos corações.

Abençoa estas famílias. Abençoa estes filhos. Abençoa esta cidade. E que o nome de JESUS CRISTO seja exaltado em Caruaru e até aos confins da terra.

Em nome do PAI, do FILHO e do ESPÍRITO SANTO.

AMÉM!"`
          },
          {
            character: "TODOS",
            text: `"AMÉM!"`
          },
          {
            character: "NARRADOR",
            direction: "Última vez",
            text: `"Obrigado por estarem conosco nesta noite. Agradecemos a cada família, a cada pai, a cada mãe, a cada criança.

Agradecemos ao Colégio Batista por este espaço. A cada professor, cada aluno, cada voluntário que tornou esta noite possível.

E lembremo-nos sempre: quando partimos o pão, quando erguemos o cálice, quando olhamos para a cruz...

FAZEMOS ISTO EM MEMÓRIA DELE.

Boa noite a todos. E FELIZ PÁSCOA — a PÁSCOA VERDADEIRA!"`
          },
        ],
        narratorDirection: "Aplausos finais. Música instrumental suave toca enquanto o público se retira. Atendentes permanecem disponíveis.",
      },
    ],
  },
];

export const technicalInfo: TechnicalInfo = {
  repertorio: [
    { number: 1, music: "Quem é Esse", artist: "Juliane Souza", moment: "Ato I — Após a preparação do cenáculo" },
    { number: 2, music: "Coroas", artist: "Sarah Oliveira", moment: "Ato II — Após o Lava-Pés" },
    { number: 3, music: "A Cruz Era Para Mim", artist: "Pedro Henrique", moment: "Ato II — Após a Última Ceia" },
    { number: 4, music: "O Rosto de Cristo (ou Rosa Vermelha)", artist: "Amanda Vanessa", moment: "Ato III — Durante a crucificação" },
    { number: 5, music: "Acredito", artist: "Leandro Gonçalves", moment: "Ato III — Após a morte / transição para ressurreição" },
    { number: 6, music: "Poderosamente Vivo", artist: "Sandra Pires", moment: "Ato IV — Encerramento triunfal" },
  ],
  cenografia: [
    "Mesa longa com almofadas (cenáculo)",
    "Pães ázimos, cálice de vinho (ou suco), ervas amargas",
    "Bacia com água e toalha (lava-pés)",
    "Barraca/caixa de isopor com ovos de Páscoa (cena da vendedora)",
    "Cruz de madeira grande (crucificação)",
    "Tecido roxo para cobrir a cruz na abertura",
    "Túmulo (estrutura coberta com tecido/pedra cenográfica)",
    "Oliveiras de tecido (Getsêmani)",
    "Biombos ou panos neutros para transições",
    "Tecido grande para rasgar (véu do templo)",
    "Tochas para os soldados",
    "Espada cenográfica (Pedro)",
    "Coroa de espinhos",
    "Pregos/martelo (som)",
    'Placa "JESUS NAZARENO, REI DOS JUDEUS"',
    "Linho para o sepultamento",
    "Especiarias (Maria Madalena)",
  ],
  figurino: [
    { personagem: "Vendedora", figurino: "Roupa moderna (jeans, camiseta) + capa simples para transformação" },
    { personagem: "Professores", figurino: "Roupa casual/social" },
    { personagem: "Discípulos e personagens bíblicos", figurino: "Túnicas, cintos, sandálias" },
    { personagem: "JESUS", figurino: "Túnica branca/bege, manto" },
    { personagem: "Maria, Marta, Mulher Jovem", figurino: "Túnicas femininas, véus" },
    { personagem: "Soldados", figurino: "Capacetes, capas vermelhas improvisadas" },
    { personagem: "Anjo(s)", figurino: "Roupa branca com luz" },
    { personagem: "Maria Madalena", figurino: "Túnica, cabelos soltos" },
  ],
  iluminacao: [
    { momento: "Abertura Solene", iluminacao: "Tênue, foco no Apresentador" },
    { momento: "Vendedora na Praça", iluminacao: "Colorida, vibrante" },
    { momento: "Monólogo da Vendedora", iluminacao: "Fria, intimista" },
    { momento: "Cenáculo / Última Ceia", iluminacao: "Âmbar, dourada, lamparinas" },
    { momento: "Getsêmani", iluminacao: "Fria, sombras longas" },
    { momento: "Julgamentos", iluminacao: "Flashes rápidos" },
    { momento: "Via Dolorosa", iluminacao: "Forte no centro" },
    { momento: "Morte de JESUS", iluminacao: "Blackout total" },
    { momento: "Túmulo vazio (madrugada)", iluminacao: "Azul-acinzentada" },
    { momento: "Anjo / Ressurreição", iluminacao: "Branca intensa" },
    { momento: "Grande Comissão", iluminacao: "Dourada, ampla" },
    { momento: "Apelo \"Foi Por Você\"", iluminacao: "Quente, suave" },
  ],
  cruzesApelo: [
    "500 cruzes pequenas de madeira ou papelão resistente",
    'Caneta dourada para escrever "FOI POR VOCÊ" em cada cruz',
    "Caixas para distribuição",
    "Atendentes treinados para orar com as pessoas",
  ],
  versiculos: [
    'Lucas 22:19 — "Fazei isto em memória de mim." (Tema central)',
    'João 3:16 — "Porque DEUS amou o mundo de tal maneira..."',
    'João 14:6 — "EU SOU o caminho, a verdade e a vida."',
    'João 8:12 — "EU SOU a luz do mundo."',
    'João 1:29 — "Eis o Cordeiro de DEUS, que tira o pecado do mundo."',
    'Mateus 26:26-28 — Instituição da Ceia',
    'Marcos 14:24 — "Isto é o meu sangue, o sangue da nova aliança."',
    'João 13:13-15 — O Lava-Pés',
    'Lucas 22:15 — "Com ardente anelo tenho desejado comer convosco esta Páscoa."',
    'Mateus 26:39-41 — Oração no Getsêmani',
    'Isaías 53 — O Servo Sofredor',
    'Lucas 23:34 — "Pai, perdoa-lhes..."',
    'João 19:30 — "Está consumado!"',
    'Lucas 23:46 — "Pai, nas tuas mãos entrego o meu espírito."',
    'Mateus 27:54 — "Verdadeiramente, este era o Filho de DEUS!"',
    'João 20:16-17 — Maria Madalena encontra Jesus',
    'João 20:27-29 — Tomé',
    'Mateus 28:18-20 — A Grande Comissão',
    'Marcos 8:36 — "Que aproveita ao homem ganhar o mundo inteiro..."',
    'João 6:68 — "Senhor, para quem iremos nós?"',
    'Romanos 5:20 — "Onde o pecado abundou, superabundou a graça."',
    'João 15:13 — "Ninguém tem maior amor do que este."',
    'João 13:34-35 — O Novo Mandamento',
    '1 Coríntios 5:7 — "Cristo, nosso Cordeiro Pascal, foi imolado."',
  ],
  estrutura: [
    { ato: "ATO I — A Troca", conteudo: "Abertura, Vendedora, Trocas, Cântaro, Mulheres, Música 1", tempo: "25-30 min" },
    { ato: "ATO II — A Ceia", conteudo: "Lava-Pés, Música 2, Pão, Cálice, Traição, Ensinamentos, Palavra pra Igreja, Música 3", tempo: "30-35 min" },
    { ato: "ATO III — A Paixão", conteudo: "Getsêmani, Traição, Julgamentos, Via Dolorosa, Cruz, Sete Palavras, Morte, Músicas 4 e 5", tempo: "25-30 min" },
    { ato: "ATO IV — A Vitória", conteudo: "Túmulo, Madalena, Discípulos, Tomé, Comissão, Música 6, Apelo, Encerramento", tempo: "30-35 min" },
  ],
};
