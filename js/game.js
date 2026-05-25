const grid = document.querySelector('.grid');
const spanPlayer = document.querySelector('.player');
const timer = document.querySelector('.timer');

const characters = [

    {id:'address-bus', pergunta: 'Qual a via de comunicação que transporta os endereços de memória do processador para a memória RAM ou outros dispositivos?'},
    {id:'cpu', pergunta: 'Quem é responsável por executar instruções e controlar o funcionamento do computador?'},
    {id:'data-bus', pergunta: 'Qual a via que transporta os próprios dados entre os componentes do computador?'},
    {id:'dma', pergunta: 'Quem faz a transferência de dados entre o computador e dispositivos de entrada e saída.'},
    {id:'memoria-eprom', pergunta: 'É um tipo de chip de memória de computador que mantém seus dados quando a energia é desligada?'},
    {id:'memoria-flash', pergunta: 'Componente de armazenamento de dados não volátil, retendo as informações salvas mesmo sem o fornecimento de energia?'},
    {id:'memoria-massa', pergunta: 'Componente de armazenamento não volátil usado para guardar grandes volumes de dados que não se perdem ao desligar o equipamento?'},
    {id:'memoria-ram', pergunta: 'Qual o componente volátil onde o computador armazena temporariamente os dados dos programas que estão em execução?'},
    {id:'memoria-rom', pergunta: 'Qual o componente que armazena dados permanente, guardando instruções básicas para o funcionamento de um dispositivo?'},
    {id:'processador-dual-core', pergunta: 'Processador com 2 núcleos de processamento, capaz de executar mais tarefas ao mesmo tempo que um núcleo simples?'},
    {id:'processador-i5', pergunta: 'Fabricado em 2009, intermediário com um bom desempenho para jogos e programas em gerais?'},
    {id:'processador-i7', pergunta: 'Fabricado em 2008, processador de alto desempenho, com maior quantidade de núcleos e thread e maior velocidade?'},
    {id:'processador-quad-core', pergunta: 'Processador com 4 núcleos de processamento, oferecendo maior desempenho em multitarefa e programas mais pesados?'},
    {id:'ula', pergunta: 'Qual unidade utilizar operações matemática e lógicas dentro do processador?'},
    {id:'registradores', pergunta: 'Memórias minúsculas e veloz na CPU para armazenar temporariamente os dados, instruções e resultados intermediários?'},
    {id:'CS', pergunta: 'Quem é o pino de controle em um circuito integrado que permite ou desativa a comunicação do componente com outros dispositivos?'},
];


const createElement = (tag, className) => {
    const element = document.createElement(tag);
    element.className = className;
    return element;
}

let firstCard = '';
let secondCard = '';
let loop;

const checkEndGame = () => {
    const disabledCards = document.querySelectorAll('.disabled-card');

    if(disabledCards.length === 28){
        clearInterval(loop);
        alert(`Prabéns, ${spanPlayer.innerHTML}! Seu tempo foi: ${timer.innerHTML}`);
    }
}

const checkCards = () => {

    const firstCharacter = firstCard.getAttribute('data-character');
    const secondCharacter = secondCard.getAttribute('data-character');

    if(firstCharacter === secondCharacter){

        setTimeout(() =>{

        firstCard.classList.add('disabled-card');
        secondCard.classList.add('disabled-card');

        firstCard = '';
        secondCard = '';

        checkEndGame();
        }, 2000)       
    } else {

        setTimeout(() => {
            
            firstCard.classList.remove('reveal-card');
            secondCard.classList.remove('reveal-card');

            firstCard = '';
            secondCard = '';
            
         },1000)


    }

}

const revealCard = ({target}) => {

    const card = target.closest('.card')

    if(!card || card.classList.contains('reveal-card') || card.classList.contains('disabled-card')){
        return;
    }

    if(firstCard === ''){
        card.classList.add('reveal-card');
        firstCard = card;
    } else if(secondCard === ''){
        card.classList.add('reveal-card');
        secondCard = card;

        checkCards();
    }
}

const createCard = (character) => {

    const card = createElement('div', 'card');
    const front = createElement('div', 'face front');
    const back = createElement('div', 'face back');

    front.style.backgroundImage = `url('../images/${character.id}.jpg')`;
    front.style.backgroundSize = `contain`;
    front.style.backgroundRepeat = `no-repeat`;
    front.style.backgroundPosition = `center`;

    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener('click', revealCard)
    card.setAttribute('data-character', character.id);

    return card;

}

const createPergunta = (character) => {
    const card = createElement('div', 'card');
    const front = createElement('div', 'face front');
    const back = createElement('div', 'face back');

    back.classList.add('back-pergunta');

    front.textContent = character.pergunta;

    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener('click', revealCard)
    card.setAttribute('data-character', character.id);

    return card;

}

const loadGame = () => {

    const imagemCards = characters.map(createCard);

    const questionCards = characters.map(createPergunta);

    const todosCards = [...imagemCards, ...questionCards];
    const shuffledCards = todosCards.sort(() => Math.random() - 0.5);

    shuffledCards.forEach(card => grid.appendChild(card));

}

const startTimer = () => {

    loop = setInterval(() => {

        const currentTime = +timer.innerHTML;
        timer.innerHTML = currentTime + 1;

    }, 1000)

}

window.onload = () => {

    spanPlayer.innerHTML = localStorage.getItem('player');

    startTimer();
    loadGame();

}


