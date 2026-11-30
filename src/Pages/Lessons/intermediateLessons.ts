import type { LessonContent } from '../../types/lesson';

export const intermediateLessons = {
  'controle-centro': {
    paragraphs: [
      'As casas d4, e4, d5 e e5 formam o centro. Peças colocadas perto dele costumam alcançar mais casas.',
      'Um peão controla as diagonais à sua frente. Um cavalo pode disputar o centro de longe: em c3, por exemplo, ele ataca d5 e e4.',
    ],
    exercises: [
      { title: 'Ocupe d4', instruction: 'Avance o peão de d2 até d4.', hint: 'O peão pode avançar duas casas a partir de d2.', explanation: 'O peão ocupa d4 e controla c5 e e5.', steps: [{ move: 'd2d4' }] },
      { title: 'Dispute o centro com o cavalo', instruction: 'Desenvolva o cavalo de b1 para uma casa de onde ele ataque d5 e e4.', hint: 'Experimente c3.', explanation: 'De c3, o cavalo ataca d5 e protege o peão branco em e4.', setup: ['e4', 'e5'], steps: [{ move: 'b1c3' }] },
    ],
    question: 'Qual casa o peão branco em d4 ataca?', answers: ['d5', 'e5', 'e4'], correctAnswer: 1,
    answerExplanation: 'De d4, o peão branco ataca c5 e e5 nas diagonais.',
  },
  'desenvolvimento-pecas': {
    paragraphs: [
      'Desenvolver uma peça significa tirá-la da casa inicial para que participe do jogo. Cavalos e bispos podem ocupar casas que pressionam o centro ou defendem seus peões.',
      'Observe se um lance de peão libera uma diagonal para o bispo. Ao desenvolver, procure também criar uma ameaça ou responder à do adversário.',
    ],
    exercises: [
      { title: 'Desenvolva com uma ameaça', instruction: 'Leve o cavalo de g1 a uma casa que ataque o peão preto em e5.', hint: 'A partir de f3, o cavalo alcança e5.', explanation: 'Cf3 põe uma peça em jogo e pressiona o peão de e5.', setup: ['e4', 'e5'], steps: [{ move: 'g1f3' }] },
      { title: 'Use a diagonal liberada', instruction: 'Desenvolva o bispo de f1 até c4 para pressionar f7.', hint: 'O avanço e2–e4 abriu a diagonal f1–e2–d3–c4.', explanation: 'Em c4, o bispo ataca f7 pela diagonal c4–d5–e6–f7.', setup: ['e4', 'e5', 'Nf3', 'Nc6'], steps: [{ move: 'f1c4' }] },
    ],
    question: 'O que torna Cf3 útil depois de e4 e ...e5?', answers: ['Desenvolve o cavalo e ataca e5', 'Captura o peão de e5', 'Abre a coluna f'], correctAnswer: 0,
    answerExplanation: 'O cavalo sai de g1 e ameaça o peão de e5 em um único lance.',
  },
  'seguranca-rei': {
    paragraphs: [
      'O roque pode tirar o rei do centro e colocar a torre em jogo. Antes de escolher o lado, examine as linhas abertas e os peões que ficarão à frente do rei.',
      'Ao preparar o roque pequeno, libere as casas entre o rei e a torre. Na hora de rocar, confira se o rei está fora de xeque e se as casas que ele atravessa e ocupa estão seguras.',
    ],
    exercises: [
      { title: 'Prepare o roque', instruction: 'Tire o bispo de f1 da frente do rei, colocando-o em e2. Após a resposta preta, faça o roque pequeno.', hint: 'Mova f1–e2 e depois e1–g1.', explanation: 'O bispo liberou f1. Com g1 também livre, o rei pôde rocar.', setup: ['e4', 'e5', 'Nf3', 'Nc6'], steps: [{ move: 'f1e2', reply: 'g8f6' }, { move: 'e1g1' }] },
      { title: 'Proteja o rei das pretas', instruction: 'Faça o roque pequeno com as pretas.', hint: 'Selecione o rei em e8 e leve-o a g8.', explanation: 'O rei ficou atrás dos peões f7, g7 e h7 e a torre entrou em f8.', setup: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'Bc5', 'O-O'], steps: [{ move: 'e8g8' }] },
    ],
    question: 'O que vale observar ao escolher o lado do roque?', answers: ['A cor da casa da torre', 'A fileira do cavalo adversário', 'As linhas abertas e a cobertura de peões'], correctAnswer: 2,
    answerExplanation: 'Linhas abertas facilitam ataques de longa distância, e os peões podem servir de abrigo para o rei.',
  },
  'colunas-abertas': {
    paragraphs: [
      'Uma coluna aberta não contém peões de nenhum dos lados. Uma torre nessa coluna pode avançar ou pressionar alvos distantes se o caminho estiver livre.',
      'Duas torres na mesma coluna podem se apoiar. Se a torre da frente avançar, a de trás pode continuar defendendo-a pela coluna.',
    ],
    exercises: [
      { title: 'Ocupe a coluna aberta', instruction: 'Coloque a torre de a1 na coluna d, que está aberta entre as colunas c e e.', hint: 'As casas b1, c1 e d1 estão livres.', explanation: 'Em d1, a torre pode usar a coluna livre de peões.', fen: '7k/2p1p3/8/8/8/8/2P1P3/R6K w - - 0 1', steps: [{ move: 'a1d1' }] },
      { title: 'Dobre as torres', instruction: 'Use a torre de a1 para apoiar a torre que já está em d3 pela mesma coluna.', hint: 'Coloque a segunda torre em d1.', explanation: 'De d1, a torre apoia a companheira em d3 e mantém a pressão na coluna d.', fen: '7k/2p1p3/8/8/8/3R4/2P1P3/R6K w - - 0 1', steps: [{ move: 'a1d1' }] },
    ],
    question: 'Quando uma coluna é aberta?', answers: ['Quando contém uma torre', 'Quando está livre de peões dos dois lados', 'Quando contém apenas peões brancos'], correctAnswer: 1,
    answerExplanation: 'Uma coluna aberta pode conter peças, mas está livre de peões.',
  },
  'postos-avancados': {
    paragraphs: [
      'Um posto avançado é uma casa em território adversário onde uma peça pode se instalar sem ser expulsa por um peão inimigo. Um peão aliado costuma dar apoio à peça.',
      'Cavalos se beneficiam dessas casas porque atacam alvos próximos em várias direções. Verifique também se uma peça adversária pode trocar o cavalo.',
    ],
    exercises: [
      { title: 'Ocupe d5', instruction: 'Instale o cavalo de c3 em d5, uma casa protegida pelo peão de e4.', hint: 'Nenhum peão preto das colunas c ou e pode atacar d5.', explanation: 'O cavalo recebe apoio de e4 e pressiona c7 e e7.', fen: '7k/pp3ppp/8/8/4P3/2N5/8/7K w - - 0 1', steps: [{ move: 'c3d5' }] },
      { title: 'Encontre o posto das pretas', instruction: 'Com as pretas, leve o cavalo de c6 a d4, onde o peão de e5 pode protegê-lo.', hint: 'O cavalo desce duas fileiras e anda uma coluna à direita.', explanation: 'Em d4, o cavalo fica apoiado por e5 e pressiona casas no campo branco, como c2 e e2.', fen: '7k/8/2n5/4p3/8/8/PP3PPP/7K b - - 0 1', steps: [{ move: 'c6d4' }] },
    ],
    question: 'Qual característica torna um posto avançado estável?', answers: ['O adversário não pode atacá-lo com um peão', 'A casa fica na borda', 'A casa tem a mesma cor do bispo'], correctAnswer: 0,
    answerExplanation: 'A ausência de um ataque de peão adversário ajuda a peça a permanecer na casa.',
  },
  'rei-ativo': {
    paragraphs: [
      'Com menos peças no tabuleiro, o rei pode ajudar a defender peões, atacar peões adversários e apoiar uma promoção.',
      'O rei precisa respeitar as casas atacadas. Ao se aproximar de um peão, conte os lances e verifique as diagonais controladas por ele.',
    ],
    exercises: [
      { title: 'Aproxime-se do seu peão', instruction: 'Mova o rei branco de e2 a e3 para proteger o peão de d4.', hint: 'Em e3, o rei fica a uma casa de d4 na diagonal.', explanation: 'O rei agora protege d4 e pode ajudar o peão a progredir.', fen: '7k/8/8/8/3P4/8/4K3/8 w - - 0 1', steps: [{ move: 'e2e3' }] },
      { title: 'Capture com o rei', instruction: 'Capture o peão preto de d5 com o rei branco em e4.', hint: 'O rei preto está longe e d5 não está defendida.', explanation: 'O rei capturou o peão pela diagonal sem entrar em xeque.', fen: '7k/8/8/3p4/4K3/8/8/8 w - - 0 1', steps: [{ move: 'e4d5' }] },
    ],
    question: 'Como o rei pode ajudar no final?', answers: ['Saltando sobre peças', 'Apoiando seus peões e atacando os adversários', 'Entrando em xeque para capturar'], correctAnswer: 1,
    answerExplanation: 'Um rei ativo pode defender e atacar peões desde que permaneça em casas seguras.',
  },
  'peao-passado': {
    paragraphs: [
      'Um peão é passado quando nenhum peão inimigo à frente dele, na mesma coluna ou nas vizinhas, pode barrar seu avanço ou capturá-lo.',
      'O rei e as outras peças ainda podem deter um peão passado. Antes de avançar rumo à promoção, observe a distância do rei adversário e as casas que ele controla.',
    ],
    exercises: [
      { title: 'Avance o peão passado', instruction: 'Avance o peão passado da coluna a até a sexta fileira.', hint: 'O peão preto de c6 está duas colunas distante e não ameaça a6.', explanation: 'O peão chegou a a6. O peão preto de c6 não pode interceptá-lo.', fen: '7k/8/2p5/P7/8/8/8/7K w - - 0 1', steps: [{ move: 'a5a6' }] },
      { title: 'Vença a corrida pela promoção', instruction: 'Com as pretas, avance o peão de h3 e, após a resposta branca, promova a dama.', hint: 'Jogue h3–h2 e depois h2–h1.', explanation: 'O rei branco estava longe demais para impedir que o peão chegasse a h1.', fen: 'k7/8/8/8/8/7p/K7/8 b - - 0 1', steps: [{ move: 'h3h2', reply: 'a2b2' }, { move: 'h2h1q' }] },
    ],
    question: 'Que peça ainda pode bloquear um peão passado?', answers: ['Nenhuma', 'Apenas outro peão da mesma coluna', 'O rei adversário, se chegar a tempo'], correctAnswer: 2,
    answerExplanation: 'A definição considera os peões inimigos. O rei e outras peças ainda podem deter o avanço.',
  },
  'oposicao-reis': {
    paragraphs: [
      'Na oposição direta, os reis ficam na mesma coluna ou fileira com uma única casa entre eles. O lado que acaba de chegar a essa configuração toma a oposição: cabe ao outro lado jogar.',
      'Em finais de rei e peão, forçar o rei adversário a sair da frente pode abrir caminho para o seu rei apoiar a promoção.',
    ],
    exercises: [
      { title: 'Tome a oposição', instruction: 'Coloque o rei branco em e4, deixando uma casa entre os dois reis na coluna e.', hint: 'O rei preto está em e6. Mova o seu de e3 para e4.', explanation: 'Com e5 entre os reis e as pretas a jogar, o rei preto precisa ceder espaço se mover.', fen: '8/8/4k3/8/8/4K3/4P3/8 w - - 0 1', steps: [{ move: 'e3e4' }] },
      { title: 'Avance quando o rei ceder', instruction: 'Após o rei preto ir de e6 a d6, avance o rei branco pela direita até f5.', hint: 'De d6, o rei preto controla e5, mas não alcança f5.', explanation: 'O rei branco ganhou espaço e ficou à frente do peão de e2.', fen: '8/8/3k4/8/4K3/8/4P3/8 w - - 0 1', steps: [{ move: 'e4f5' }] },
    ],
    question: 'Na oposição direta, como os reis ficam posicionados?', answers: ['Em diagonal, encostados', 'Na mesma coluna ou fileira, com uma casa entre eles', 'Nos cantos opostos do tabuleiro'], correctAnswer: 1,
    answerExplanation: 'Com uma casa entre os reis, nenhum deles pode ocupar a casa intermediária.',
  },
  'mates-basicos': {
    paragraphs: [
      'Torre e rei ou dama e rei podem dar mate a um rei sozinho. Use a peça de longo alcance para restringir o espaço e aproxime o seu rei para cobrir as fugas.',
      'Na borda, a torre pode dar xeque ao longo de toda a fileira. A dama também pode dar mate de perto quando o rei aliado a protege.',
    ],
    exercises: [
      { title: 'Mate com torre', instruction: 'Dê mate usando a torre de a1 para atacar o rei preto pela oitava fileira.', hint: 'O rei branco em e6 controla d7, e7 e f7. Jogue a1–a8.', explanation: 'A torre dá xeque e cobre a oitava fileira. O rei branco impede a fuga pela sétima.', fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1', steps: [{ move: 'a1a8' }] },
      { title: 'Mate com dama protegida', instruction: 'Leve a dama de g5 para g7 e dê mate no rei preto.', hint: 'O rei branco em f6 protege g7.', explanation: 'A dama dá xeque, cobre g8 e h7 e não pode ser capturada pelo rei preto.', fen: '7k/8/5K2/6Q1/8/8/8/8 w - - 0 1', steps: [{ move: 'g5g7' }] },
    ],
    question: 'Qual é a função do rei branco no mate com torre deste exercício?', answers: ['Cobrir as fugas na sétima fileira', 'Dar xeque diretamente', 'Capturar a própria torre'], correctAnswer: 0,
    answerExplanation: 'A torre dá o xeque e o rei aliado cobre as casas de fuga.',
  },
  afogamento: {
    paragraphs: [
      'Há afogamento quando o lado a jogar está sem lances legais e seu rei está fora de xeque. A partida termina empatada.',
      'Ao usar dama e rei contra um rei sozinho, confira as casas de fuga antes de restringir ainda mais o rei adversário. Se você retirar a última fuga, o lance precisa dar xeque para ser mate.',
    ],
    exercises: [
      { title: 'Reconheça o afogamento', instruction: 'Veja o que acontece ao mover a dama de f7 para g6.', hint: 'Depois do lance, a dama cobre g7 e h7 e ataca g8 pela coluna g, mas não ataca h8.', explanation: 'O rei preto ficou sem lances legais e fora de xeque. A posição é empate por afogamento.', fen: '7k/5Q2/5K2/8/8/8/8/8 w - - 0 1', steps: [{ move: 'f7g6' }] },
      { title: 'Escolha o mate', instruction: 'Da mesma posição inicial, leve a dama de f7 para g7 e dê mate.', hint: 'Em g7, a dama dá xeque na diagonal e fica protegida pelo rei de f6.', explanation: 'O rei preto ficou sem defesa legal e em xeque. A posição é xeque-mate.', fen: '7k/5Q2/5K2/8/8/8/8/8 w - - 0 1', steps: [{ move: 'f7g7' }] },
    ],
    question: 'Qual é o resultado quando o lado a jogar está fora de xeque e sem lances legais?', answers: ['Vitória de quem tem mais peças', 'Xeque-mate', 'Empate por afogamento'], correctAnswer: 2,
    answerExplanation: 'Sem lance legal e fora de xeque, a partida está empatada por afogamento.',
  },
} satisfies Record<string, LessonContent>;
