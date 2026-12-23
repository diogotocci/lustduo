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
    slug: 'toques',
    name: 'Toques e Carícias',
    cards: [
      { id: 'toq-1', subject: 'ela', text: 'Ser masturbada só com a mão dele, até gozar, sem penetração.' },
      { id: 'toq-2', subject: 'ele', text: 'Ser masturbado só com a mão dela, até gozar, sem penetração.' },
      { id: 'toq-3', subject: 'ela', text: 'Guiar a mão dele mostrando a pressão e o ritmo exatos.' },
      { id: 'toq-4', subject: 'ele', text: 'Guiar a mão dela mostrando a pressão e o ritmo exatos.' },
      { id: 'toq-5', subject: 'dois', text: 'Tomar banho juntos só se ensaboando, sem transar.' },
      { id: 'toq-6', subject: 'ela', text: 'Receber carinho no corpo inteiro por dez minutos, sem ninguém tocar nas partes óbvias.' },
      { id: 'toq-7', subject: 'dois', text: 'Se tocar ao mesmo tempo, deitados juntos, cada um em si.' },
    ],
  },
  {
    slug: 'oral',
    name: 'Oral',
    cards: [
      { id: 'oral-1', subject: 'ela', text: 'Receber oral até gozar, sem pressa e sem revezar.' },
      { id: 'oral-2', subject: 'ele', text: 'Receber oral até gozar, sem pressa e sem revezar.' },
      { id: 'oral-3', subject: 'dois', text: 'Fazer 69.' },
      { id: 'oral-4', subject: 'ela', text: 'Sentar no rosto dele.' },
      { id: 'oral-5', subject: 'ela', text: 'Deixar ele gozar na boca dela.' },
      { id: 'oral-6', subject: 'ele', text: 'Ser chupado fora da cama, em outro cômodo, sem ir até o fim.' },
      { id: 'oral-7', subject: 'dois', text: 'Dizer em voz alta, durante, exatamente como gosta.' },
      // Moved here from sensorial. The id stays as it was: it belongs to the card, not to the theme.
      { id: 'sens-7', subject: 'ela', text: 'Receber beijo grego.' },
    ],
  },
  {
    slug: 'desejos',
    name: 'Desejos e Fantasias',
    cards: [
      { id: 'des-1', subject: 'dois', text: 'Contar um para o outro a fantasia que nunca foi dita em voz alta.' },
      { id: 'des-2', subject: 'ela', text: 'Narrar uma fantasia dela em voz alta durante o sexo.' },
      { id: 'des-3', subject: 'ele', text: 'Narrar uma fantasia dele em voz alta durante o sexo.' },
      { id: 'des-4', subject: 'ela', text: 'Mandar uma fantasia inteira por escrito para ele ler no meio do dia.' },
      { id: 'des-5', subject: 'ele', text: 'Mandar uma fantasia inteira por escrito para ela ler no meio do dia.' },
      { id: 'des-6', subject: 'dois', text: 'Escrever cada um a sua fantasia num papel e trocar, sem comentar na hora.' },
      { id: 'des-7', subject: 'ela', text: 'Pedir, no meio do sexo, uma coisa que ela nunca pediu antes.' },
    ],
  },
  {
    slug: 'lugares',
    name: 'Lugares',
    cards: [
      { id: 'lug-3', subject: 'ela', text: 'Sentar no colo dele dentro do carro, num lugar escuro.' },
      { id: 'lug-4', subject: 'dois', text: 'Pagar um hotel só pelo prazer de transar em outro lugar.' },
      { id: 'lug-7', subject: 'dois', text: 'Dar uma rapidinha no banheiro de um bar ou restaurante.' },
      { id: 'lug-8', subject: 'dois', text: 'Transar na piscina ou no mar.' },
      { id: 'lug-9', subject: 'dois', text: 'Transar na casa de outra pessoa, numa visita ou numa festa.' },
      { id: 'lug-10', subject: 'dois', text: 'Transar ao ar livre, sem ninguém por perto.' },
      { id: 'lug-6', subject: 'ele', text: 'Levar ela para um lugar onde nunca transaram e decidir na hora.' },
    ],
  },
  {
    slug: 'desafios',
    name: 'Desafios Sensuais',
    cards: [
      { id: 'desaf-1', subject: 'dois', text: 'Transar sem dizer uma palavra do começo ao fim.' },
      { id: 'desaf-2', subject: 'dois', text: 'Transar com a regra de ninguém tirar a roupa toda.' },
      { id: 'desaf-3', subject: 'ela', text: 'Tirar a roupa devagar para ele, sem ser tocada.' },
      { id: 'desaf-4', subject: 'ele', text: 'Tirar a roupa devagar para ela, sem ser tocado.' },
      { id: 'desaf-5', subject: 'dois', text: 'Passar a noite inteira sem penetração.' },
      { id: 'desaf-6', subject: 'dois', text: 'Trocar quem conduz: quem costuma começar não pode começar.' },
      { id: 'desaf-7', subject: 'ela', text: 'Ficar parada, sem se mexer, enquanto ele faz o que quiser por dez minutos.' },
    ],
  },
  {
    slug: 'exibicionismo',
    name: 'Exibicionismo',
    cards: [
      {
        id: 'exib-1',
        subject: 'ela',
        text: 'Ir ao supermercado com uma roupa bem provocante: vestido bem curto, short deixando a bunda aparecer de leve.',
      },
      { id: 'exib-2', subject: 'ela', text: 'Usar um biquíni bem pequeno na praia, com ele junto.' },
      { id: 'exib-3', subject: 'ela', text: 'Sair sem calcinha e só ele saber.' },
      { id: 'exib-4', subject: 'ela', text: 'Deixar a calcinha aparecer de propósito, num lugar com gente.' },
      { id: 'exib-5', subject: 'ele', text: 'Tirar fotos provocantes dela num lugar público.' },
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
    slug: 'voyeurismo',
    name: 'Voyeurismo',
    cards: [
      { id: 'voy-1', subject: 'ele', text: 'Ver ela se masturbando até o fim, sem tocar.' },
      { id: 'voy-2', subject: 'ela', text: 'Ver ele se masturbando até o fim, sem tocar.' },
      { id: 'voy-3', subject: 'dois', text: 'Assistir pornô juntos e falar o que gostam.' },
      { id: 'voy-8', subject: 'ela', text: 'Masturbar ele enquanto ele assiste a um pornô escolhido por ela.' },
      { id: 'voy-9', subject: 'ele', text: 'Masturbar ela enquanto ela assiste a um pornô escolhido por ele.' },
      { id: 'voy-6', subject: 'ela', text: 'Receber massagem de um desconhecido enquanto ele olha.' },
      { id: 'voy-5', subject: 'dois', text: 'Transar de frente para o espelho, olhando.' },
      { id: 'voy-7', subject: 'ela', text: 'Andar num lugar público com uma roupa marcando o corpo, enquanto ele observa de longe.' },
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
    slug: 'escolha-livre',
    name: 'Escolha Livre',
    cards: [
      { id: 'esc-1', subject: 'ela', text: 'Dar a ele uma noite em que ela faz tudo o que ele pedir.' },
      { id: 'esc-2', subject: 'ele', text: 'Dar a ela uma noite em que ele faz tudo o que ela pedir.' },
      { id: 'esc-3', subject: 'ela', text: 'Aceitar um pedido dele sem saber qual é, podendo parar a qualquer momento.' },
      { id: 'esc-4', subject: 'ele', text: 'Aceitar um pedido dela sem saber qual é, podendo parar a qualquer momento.' },
      { id: 'esc-5', subject: 'dois', text: 'Cada um escreve três coisas, sorteia uma e faz.' },
      { id: 'esc-6', subject: 'dois', text: 'Deixar o outro escolher um match da lista e não saber qual até a hora.' },
      { id: 'esc-7', subject: 'dois', text: 'Marcar uma data em que a regra é fazer algo que nunca fizeram.' },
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
      { id: 'reg-6', subject: 'dois', text: 'Transmitir uma transa ao vivo numa plataforma, com espectadores.' },
    ],
  },
  {
    slug: 'liberal',
    name: 'Liberal',
    cards: [
      { id: 'lib-6', subject: 'dois', text: 'Ir a uma balada liberal, só para olhar.' },
      { id: 'lib-2', subject: 'ele', text: 'Ver ela com outra pessoa.' },
      { id: 'lib-3', subject: 'ela', text: 'Ver ele com outra pessoa.' },
      { id: 'lib-4', subject: 'dois', text: 'Fazer um ménage com outra mulher.' },
      { id: 'lib-5', subject: 'dois', text: 'Fazer um ménage com outro homem.' },
      { id: 'lib-7', subject: 'dois', text: 'Fazer um ménage com alguém conhecido.' },
      { id: 'lib-8', subject: 'dois', text: 'Fazer uma troca de casais.' },
    ],
  },
];
