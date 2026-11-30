export const learningModules = [
  {
    id: 'fundamentos',
    title: 'Fundamentos do tabuleiro e movimento das peças',
    description: 'Conheça o tabuleiro, os movimentos das peças e as regras para começar a jogar.',
    lessons: [
      { id: 'tabuleiro-coordenadas', title: 'O tabuleiro e as coordenadas' },
      { id: 'peao-promocao', title: 'O peão e a promoção' },
      { id: 'cavalo', title: 'O cavalo e seu movimento' },
      { id: 'dama-torres-bispos', title: 'A dama, as torres e os bispos' },
      { id: 'rei-roque', title: 'O rei e o roque' },
    ],
  },
  {
    id: 'taticas',
    title: 'Táticas iniciais, xeque e xeque-mate',
    description: 'Entenda as ameaças ao rei, as defesas e os primeiros recursos táticos.',
    lessons: [
      { id: 'xeque-defesas', title: 'O xeque e como responder' },
      { id: 'mate-pastor', title: 'O mate do pastor e como se defender' },
      { id: 'cravada-garfo', title: 'Cravada e garfo' },
      { id: 'trocas-material', title: 'Trocas favoráveis e contagem de material' },
      { id: 'partida-guiada', title: 'Partida guiada' },
    ],
  },
  {
    id: 'abertura-estrategia',
    title: 'Abertura e estratégia',
    description: 'Dispute o centro, desenvolva as peças e aprenda a encontrar casas e colunas úteis.',
    lessons: [
      { id: 'controle-centro', title: 'Controle do centro' },
      { id: 'desenvolvimento-pecas', title: 'Desenvolvimento das peças' },
      { id: 'seguranca-rei', title: 'Segurança do rei na abertura' },
      { id: 'colunas-abertas', title: 'Torres e colunas abertas' },
      { id: 'postos-avancados', title: 'Postos avançados para cavalos' },
    ],
  },
  {
    id: 'finais',
    title: 'Finais de partida',
    description: 'Ative o rei, use peões passados e pratique mates básicos e posições de empate.',
    lessons: [
      { id: 'rei-ativo', title: 'O rei ativo no final' },
      { id: 'peao-passado', title: 'O peão passado' },
      { id: 'oposicao-reis', title: 'A oposição dos reis' },
      { id: 'mates-basicos', title: 'Mates com torre e dama' },
      { id: 'afogamento', title: 'Afogamento e como evitá-lo' },
    ],
  },
];
