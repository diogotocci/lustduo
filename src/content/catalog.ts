// The catalogue is content, not logic: themes are answered in this exact order, lightest first.
// Card ids are stable and must never be reused for different text, because answers reference them.

export type Subject = 'ela' | 'ele' | 'dois';

export type Card = {
  id: string;
  subject: Subject;
  text: string;
};

export type Theme = {
  slug: string;
  name: string;
  cards: Card[];
};

export const THEMES: Theme[] = [
  {
    slug: 'provocacao',
    name: 'Provocação',
    cards: [
      { id: 'prov-1', subject: 'ela', text: 'Mandar uma foto provocante para ele no meio do dia de trabalho.' },
      { id: 'prov-2', subject: 'ele', text: 'Mandar uma mensagem dizendo exatamente o que quer fazer com ela mais tarde.' },
      { id: 'prov-3', subject: 'dois', text: 'Passar um jantar inteiro se provocando por baixo da mesa.' },
      { id: 'prov-4', subject: 'ela', text: 'Tirar a calcinha no carro antes de chegar em casa e entregar na mão dele.' },
      { id: 'prov-5', subject: 'ele', text: 'Encostar nela em público de um jeito que só os dois entendem.' },
      { id: 'prov-6', subject: 'dois', text: 'Combinar de não se tocar a noite toda, até os dois não aguentarem mais.' },
    ],
  },
  {
    slug: 'sensorial',
    name: 'Sensorial',
    cards: [
      { id: 'sens-1', subject: 'ela', text: 'Ser vendada e não saber o que vem.' },
      { id: 'sens-2', subject: 'ele', text: 'Ser vendado e não saber o que vem.' },
      { id: 'sens-3', subject: 'dois', text: 'Usar gelo, ou algo quente, na pele um do outro.' },
      { id: 'sens-4', subject: 'ela', text: 'Receber uma massagem com óleo que termina onde ela quiser.' },
      { id: 'sens-5', subject: 'ele', text: 'Ser tocado devagar por vários minutos, sem poder retribuir.' },
      { id: 'sens-6', subject: 'dois', text: 'Passar meia hora só de preliminares, sem penetração.' },
    ],
  },
  {
    slug: 'lugares',
    name: 'Lugares',
    cards: [
      { id: 'lug-1', subject: 'dois', text: 'Transar no chuveiro.' },
      { id: 'lug-2', subject: 'dois', text: 'Transar no sofá da sala, com a luz acesa.' },
      { id: 'lug-3', subject: 'ela', text: 'Sentar no colo dele dentro do carro, num lugar escuro.' },
      { id: 'lug-4', subject: 'dois', text: 'Pagar um hotel só pelo prazer de transar em outro lugar.' },
      { id: 'lug-5', subject: 'dois', text: 'Transar na cozinha, no meio da tarde.' },
      { id: 'lug-6', subject: 'ele', text: 'Levar ela para um lugar onde nunca transaram e decidir na hora.' },
    ],
  },
  {
    slug: 'exibicionismo',
    name: 'Exibicionismo',
    cards: [
      { id: 'exib-1', subject: 'ela', text: 'Ir ao supermercado com uma roupa que deixa pouco para a imaginação.' },
      { id: 'exib-2', subject: 'ela', text: 'Usar um biquíni bem pequeno na praia, com ele junto.' },
      { id: 'exib-3', subject: 'ela', text: 'Sair sem calcinha e só ele saber.' },
      { id: 'exib-4', subject: 'ela', text: 'Deixar a calcinha aparecer de propósito, num lugar com gente.' },
      { id: 'exib-5', subject: 'ele', text: 'Tirar fotos dela num lugar público, de madrugada.' },
      { id: 'exib-6', subject: 'dois', text: 'Transar num lugar onde alguém poderia ver.' },
    ],
  },
  {
    slug: 'brinquedos',
    name: 'Brinquedos',
    cards: [
      { id: 'brin-1', subject: 'ela', text: 'Usar um vibrador enquanto ele assiste.' },
      { id: 'brin-2', subject: 'ele', text: 'Controlar o vibrador que ela está usando.' },
      { id: 'brin-3', subject: 'ela', text: 'Usar um vibrador com controle remoto num lugar público.' },
      { id: 'brin-4', subject: 'dois', text: 'Escolher e comprar um brinquedo novo juntos.' },
      { id: 'brin-5', subject: 'ela', text: 'Usar um plug anal pequeno durante o sexo.' },
      { id: 'brin-6', subject: 'ele', text: 'Ser penetrado por ela com um dedo durante o sexo.' },
    ],
  },
  {
    slug: 'roleplay',
    name: 'Roleplay',
    cards: [
      { id: 'role-1', subject: 'dois', text: 'Fingir que não se conhecem e se encontrar num bar.' },
      { id: 'role-2', subject: 'ela', text: 'Viver um personagem, com roupa e tudo.' },
      { id: 'role-3', subject: 'ele', text: 'Viver um personagem, com roupa e tudo.' },
      { id: 'role-4', subject: 'dois', text: 'Seguir um roteiro combinado antes, com fala e tudo.' },
      { id: 'role-5', subject: 'ela', text: 'Ser a que conduz a cena inteira.' },
      { id: 'role-6', subject: 'ele', text: 'Ser o que conduz a cena inteira.' },
    ],
  },
  {
    slug: 'voyeurismo',
    name: 'Voyeurismo',
    cards: [
      { id: 'voy-1', subject: 'ele', text: 'Ver ela se masturbando até o fim, sem tocar.' },
      { id: 'voy-2', subject: 'ela', text: 'Ver ele se masturbando até o fim, sem tocar.' },
      { id: 'voy-3', subject: 'dois', text: 'Assistir pornô juntos e falar o que gostam.' },
      { id: 'voy-4', subject: 'ela', text: 'Ser observada se arrumando, fingindo que não percebeu.' },
      { id: 'voy-5', subject: 'dois', text: 'Transar de frente para o espelho, olhando.' },
    ],
  },
  {
    slug: 'bondage-leve',
    name: 'Bondage leve',
    cards: [
      { id: 'bond-1', subject: 'ela', text: 'Ter as mãos amarradas com algo macio.' },
      { id: 'bond-2', subject: 'ele', text: 'Ter as mãos amarradas com algo macio.' },
      { id: 'bond-3', subject: 'ela', text: 'Ficar de olhos vendados e mãos presas ao mesmo tempo.' },
      { id: 'bond-4', subject: 'ele', text: 'Ficar de olhos vendados e mãos presas ao mesmo tempo.' },
      { id: 'bond-5', subject: 'ela', text: 'Ser imobilizada pelo peso dele, sem corda nenhuma.' },
      { id: 'bond-6', subject: 'dois', text: 'Revezar quem amarra e quem é amarrado, na mesma noite.' },
    ],
  },
  {
    slug: 'dominacao',
    name: 'Dominação',
    cards: [
      { id: 'dom-1', subject: 'ele', text: 'Mandar nela durante o sexo, com ordem dita em voz alta.' },
      { id: 'dom-2', subject: 'ela', text: 'Mandar nele durante o sexo, com ordem dita em voz alta.' },
      { id: 'dom-3', subject: 'ele', text: 'Decidir a hora em que ela pode gozar.' },
      { id: 'dom-4', subject: 'ela', text: 'Decidir a hora em que ele pode gozar.' },
      { id: 'dom-5', subject: 'ela', text: 'Obedecer uma regra dele por uma noite inteira.' },
      { id: 'dom-6', subject: 'dois', text: 'Usar tapa, puxão de cabelo ou mão no pescoço, combinado antes.' },
    ],
  },
  {
    slug: 'registro-intimo',
    name: 'Registro íntimo',
    cards: [
      { id: 'reg-1', subject: 'dois', text: 'Gravar um vídeo dos dois transando, só para os dois.' },
      { id: 'reg-2', subject: 'ela', text: 'Tirar fotos íntimas e mandar para ele.' },
      { id: 'reg-3', subject: 'ele', text: 'Tirar fotos íntimas e mandar para ela.' },
      { id: 'reg-4', subject: 'dois', text: 'Assistir juntos a um vídeo que eles mesmos gravaram.' },
      { id: 'reg-5', subject: 'dois', text: 'Gravar o áudio de uma transa e ouvir depois.' },
    ],
  },
  {
    slug: 'liberal',
    name: 'Liberal',
    cards: [
      { id: 'lib-1', subject: 'dois', text: 'Conversar a sério sobre ménage, sem compromisso de fazer.' },
      { id: 'lib-2', subject: 'ele', text: 'Ver ela com outra pessoa.' },
      { id: 'lib-3', subject: 'ela', text: 'Ver ele com outra pessoa.' },
      { id: 'lib-4', subject: 'dois', text: 'Fazer um ménage com outra mulher.' },
      { id: 'lib-5', subject: 'dois', text: 'Fazer um ménage com outro homem.' },
      { id: 'lib-6', subject: 'dois', text: 'Ir a uma festa de casais, só para olhar.' },
    ],
  },
];
