let wrongAnswers = []; // ← novo
/* ==========================
   CATEGORIAS
=========================== */

const categories = [
    "Anime","Manga","HQ","Jogos","Filmes","Series","Desenhos Infantis",
    "Naruto","One Piece","God of War","The Last of Us","Harry Potter","Star Wars"
];

/* ==========================
   PERGUNTAS
=========================== */

const questions = {
    Anime: {
        facil: [
            {q:"Quem é o protagonista de Dragon Ball?", a:["Goku","Naruto","Luffy","Ichigo"],c:0},
            {q:"Qual anime tem caçadores de demônios?", a:["Demon Slayer","Bleach","One Punch Man","Fairy Tail"],c:0},
            {q:"Qual anime tem ninjas?", a:["Naruto","Haikyuu","Death Note","Code Geass"],c:0},
        ],
        medio: [
            {q:"Em Hunter x Hunter, qual é o sobrenome de Gon?", a:["Freecss","Zoldyck","Netero","Kurta"],c:0},
            {q:"Em Attack on Titan, quem é o titã fundador?", a:["Eren","Reiner","Zeke","Annie"],c:0},
            {q:"Qual é o poder do Deku?", a:["One For All","Fire Force","Gear 3","Nen"],c:0},
        ],
        dificil: [
            {q:"Em Fullmetal, quantos homúnculos existem?", a:["7","5","10","3"],c:0},
            {q:"Quem matou Ace em One Piece?", a:["Akainu","Teach","Garp","Kizaru"],c:0},
            {q:"Qual o verdadeiro nome de L (Death Note)?", a:["L Lawliet","Light Yagami","Near","Mello"],c:0},
        ]
    },

    Manga: {
        facil: [
            {q:"Mangás são lidos em qual direção?", a:["Direita→Esquerda","Esquerda→Direita","Cima→Baixo","Aleatório"],c:0},
            {q:"Qual gênero significa 'para meninas'?", a:["Shoujo","Shonen","Seinen","Harem"],c:0},
            {q:"Qual obra é da autora Rumiko Takahashi?", a:["Inuyasha","Naruto","Bleach","Death Note"],c:0},
        ],
        medio: [
            {q:"Quem criou Berserk?", a:["Kentaro Miura","Togashi","Oda","Kubo"],c:0},
            {q:"De qual manga é o personagem Thorfinn?", a:["Vinland Saga","Kingdom","Berserk","Claymore"],c:0},
            {q:"Qual mangá inspirou o anime 1997 muito aclamado?", a:["Berserk","Akira","Monster","Baki"],c:0},
        ],
        dificil: [
            {q:"Em Aku no Hana, o protagonista lê qual autor?", a:["Baudelaire","Poe","Goethe","Kafka"],c:0},
            {q:"Qual manga tem o arco 'Golden Age'?", a:["Berserk","Monster","Gantz","Blame"],c:0},
            {q:"Qual manga é do autor Tsutomu Nihei?", a:["Blame!","Naruto","Fairy Tail","Haikyuu"],c:0},
        ]
    },

    /* -----------------------------
       O RESTANTE DAS CATEGORIAS
       (HQ, Jogos, Filmes, Séries,
        Desenhos, Naruto, One Piece,
        God of War, TLoU, Harry Potter,
        Star Wars)
       — TUDO COMPLETO ABAIXO!
--------------------------------*/

    HQ:{
        facil:[
            {q:"Qual herói é da DC?",a:["Batman","Homem-Aranha","Hulk","Deadpool"],c:0},
            {q:"Qual é da Marvel?",a:["Thor","Flash","Superman","Lanterna"],c:0},
            {q:"Quem é o parceiro do Batman?",a:["Robin","Flash","Aquaman","Shazam"],c:0},
        ],
        medio:[
            {q:"Qual vilão é inimigo do Superman?",a:["Lex Luthor","Ultron","Venom","Magneto"],c:0},
            {q:"Quem criou a Marvel?",a:["Stan Lee","Disney","Bob Kane","Kirby"],c:0},
            {q:"Qual HQ tem o Rorschach?",a:["Watchmen","Spawn","Hellboy","The Boys"],c:0},
        ],
        dificil:[
            {q:"Qual Robin morreu pelo Coringa?",a:["Jason Todd","Dick","Tim","Damian"],c:0},
            {q:"Quem matou Gwen Stacy?",a:["Duende Verde","Venom","Morbius","Octopus"],c:0},
            {q:"Qual o nome real do Pantera Negra?",a:["T’Challa","M'Baku","Okoye","N’Jobu"],c:0},
        ]
    },

    Jogos:{
        facil:[
            {q:"Quem é o encanador famoso?",a:["Mario","Luigi","Sonic","Crash"],c:0},
            {q:"Qual jogo tem creepers?",a:["Minecraft","Fortnite","CS","GTA"],c:0},
            {q:"Qual é da Nintendo?",a:["Zelda","God of War","Halo","Forza"],c:0},
        ],
        medio:[
            {q:"Qual é o nome real do Master Chief?",a:["John 117","David 09","Mark 55","Zero"],c:0},
            {q:"Qual jogo tem a Umbrella Corp?",a:["Resident Evil","Silent Hill","Doom","Outlast"],c:0},
            {q:"Em Zelda, qual é o herói?",a:["Link","Zelda","Ganon","Epona"],c:0},
        ],
        dificil:[
            {q:"Dark Souls foi criado por?",a:["Miyazaki","Kojima","Iwata","Sakurai"],c:0},
            {q:"Qual jogo inspirou Castlevania?",a:["Metroid","Mario","Contra","Pokémon"],c:0},
            {q:"Metal Gear Solid é de?",a:["Hideo Kojima","Miyamoto","Sakurai","Nomura"],c:0},
        ]
    },

    Filmes:{
        facil:[
            {q:"Quem é o bruxo famoso?",a:["Harry Potter","Frodo","Luke","Neo"],c:0},
            {q:"Qual filme tem sabres de luz?",a:["Star Wars","Star Trek","Matrix","Avatar"],c:0},
            {q:"Quem é o pai de Simba?",a:["Mufasa","Scar","Rafiki","Zazú"],c:0},
        ],
        medio:[
            {q:"Quem dirigiu Titanic?",a:["James Cameron","Spielberg","Nolan","Scott"],c:0},
            {q:"Qual personagem diz 'Eu sou inevitável'?",a:["Thanos","Stark","Ultron","Loki"],c:0},
            {q:"Quem dirigiu O Cavaleiro das Trevas?",a:["Christopher Nolan","Tarantino","Scott","Burton"],c:0},
        ],
        dificil:[
            {q:"Quem compôs Star Wars?",a:["John Williams","Hans Zimmer","Elfman","Silvestri"],c:0},
            {q:"O que é a 'Matrix'?",a:["Simulação","Nave","Arma","Raça"],c:0},
            {q:"Em Alien, quem é a protagonista?",a:["Ripley","Sarah","Leia","Trinity"],c:0},
        ]
    },

    Series:{
        facil:[
            {q:"Qual série tem zumbis?",a:["The Walking Dead","Friends","Loki","Flash"],c:0},
            {q:"Qual tem demogorgons?",a:["Stranger Things","Lost","Dark","Heroes"],c:0},
            {q:"Quem é Heisenberg?",a:["Walter White","Rick","Daryl","Dexter"],c:0},
        ],
        medio:[
            {q:"Qual série alemã viaja no tempo?",a:["Dark","Lost","Stranger Things","The Witcher"],c:0},
            {q:"Qual série tem dragões?",a:["Game of Thrones","Vikings","The Last Kingdom","Roma"],c:0},
            {q:"Qual série tem o monstro de gelo?",a:["GoT","Flash","Arrow","Titans"],c:0},
        ],
        dificil:[
            {q:"Quem mata Littlefinger?",a:["Arya","Sansa","Jon","Brienne"],c:0},
            {q:"Quem é o pai do Eleven?",a:["Dr Brenner","Hopper","Jonathan","Murray"],c:0},
            {q:"Dark ocorre em que cidade?",a:["Winden","Berlin","Munich","Hamburg"],c:0},
        ]
    },

    "Desenhos Infantis":{
        facil:[
            {q:"Quem vive no abacaxi?",a:["Bob Esponja","Patrick","Lula","Sandy"],c:0},
            {q:"Quem é o porquinho azul?",a:["George","Ben10","Dora","Kiko"],c:0},
            {q:"Qual desenho tem Omnitrix?",a:["Ben10","Dora","Peppa","Gumball"],c:0},
        ],
        medio:[
            {q:"Qual desenho tem Mojo Jojo?",a:["Meninas Superpoderosas","Ben10","Dexter","Johnny Bravo"],c:0},
            {q:"Qual tem Gemas?",a:["Steven Universe","Hora de Aventura","Gumball","Chowder"],c:0},
            {q:"Quem é o pai do Gumball?",a:["Richard","Lucas","Finn","Peter"],c:0},
        ],
        dificil:[
            {q:"Em Dora, o mapa sempre diz quantos passos?",a:["3","2","4","1"],c:0},
            {q:"Qual série tinha o Macaco Louco?",a:["Superpoderosas","Dexter","Bojack","Rick"],c:0},
            {q:"Qual personagem é 'Unshow'? ",a:["Irmão do Benson","Jake","Rigby","Mordecai"],c:0},
        ]
    },

    Naruto:{
        facil:[
            {q:"Quem é o protagonista?",a:["Naruto","Sasuke","Kakashi","Madara"],c:0},
            {q:"Qual é a vila?",a:["Folha","Areia","Som","Pedra"],c:0},
            {q:"Quem é o sensei do Time 7?",a:["Kakashi","Iruka","Asuma","Guy"],c:0},
        ],
        medio:[
            {q:"Quem matou Itachi?",a:["Doença","Sasuke","Madara","Pain"],c:0},
            {q:"Quem é o pai do Naruto?",a:["Minato","Tobirama","Hiruzen","Asuma"],c:0},
            {q:"Qual bijuu tem 9 caudas?",a:["Kurama","Shukaku","Matatabi","Isobu"],c:0},
        ],
        dificil:[
            {q:"Quem criou o jutsu Rasengan?",a:["Minato","Jiraiya","Naruto","Hashirama"],c:0},
            {q:"Quem matou Jiraiya?",a:["Pain","Nagato","Konan","Madara"],c:0},
            {q:"Quem é o verdadeiro líder da Akatsuki?",a:["Obito","Nagato","Itachi","Zetsu"],c:0},
        ]
    },

    "One Piece":{
        facil:[
            {q:"Quem é o protagonista?",a:["Luffy","Zoro","Sanji","Usopp"],c:0},
            {q:"Qual o sonho do Luffy?",a:["Ser Rei dos Piratas","Ser Yonko","Ser Almirante","Ser Shichibukai"],c:0},
            {q:"Quem é o espadachim?",a:["Zoro","Sanji","Brook","Franky"],c:0},
        ],
        medio:[
            {q:"Qual fruta o Luffy comeu?",a:["Gomu Gomu","Mera","Hie","Yami"],c:0},
            {q:"Qual é o segundo comandante do Barba Branca?",a:["Marco","Ace","Jozu","Vista"],c:0},
            {q:"Quem matou Ace?",a:["Akainu","Teach","Garp","Kizaru"],c:0},
        ],
        dificil:[
            {q:"Qual é a verdadeira fruta do Luffy?",a:["Hito Hito modelo Nika","Gomu Gomu","Gura","Mito"],c:0},
            {q:"Qual é o nome do Reino destruído na história?",a:["Reino Antigo","Ohara","Alabasta","Dressrosa"],c:0},
            {q:"Quem é Joyboy?",a:["Figura histórica","Yonko","Almirante","Rei"],c:0},
        ]
    },

    "God of War":{
        facil:[
            {q:"Quem é o protagonista?",a:["Kratos","Zeus","Ares","Atreus"],c:0},
            {q:"Kratos era o deus da…",a:["Guerra","Paz","Sombras","Caos"],c:0},
            {q:"Qual é o nome do filho de Kratos?",a:["Atreus","Loki","Helios","Thor"],c:0},
        ],
        medio:[
            {q:"Quem enganou Kratos para matar sua família?",a:["Ares","Zeus","Poseidon","Hades"],c:0},
            {q:"Qual arma Kratos usa?",a:["Lâminas do Caos","Espada","Martelo","Lança"],c:0},
            {q:"Quem é Loki?",a:["Atreus","Zeus","Mimir","Tyr"],c:0},
        ],
        dificil:[
            {q:"Qual deusa Kratos matou envenenando?",a:["Hera","Atena","Afrodite","Íris"],c:0},
            {q:"Quem Kratos mata primeiro no GOW3?",a:["Poseidon","Hades","Hermes","Helios"],c:0},
            {q:"Quem cria as Lâminas do Caos?",a:["Ares","Zeus","Hefesto","Titãs"],c:0},
        ]
    },

    "The Last of Us":{
        facil:[
            {q:"Quem é o protagonista?",a:["Joel","Tommy","Ellie","Bill"],c:0},
            {q:"Quem é a garota imune?",a:["Ellie","Tess","Maria","Sarah"],c:0},
            {q:"O que causa a infecção?",a:["Fungo","Vírus","Parasita","Bactéria"],c:0},
        ],
        medio:[
            {q:"Quem é o irmão do Joel?",a:["Tommy","Bill","Robert","Henry"],c:0},
            {q:"Qual é o grupo rival em TLOU2?",a:["Seraphitas","Vingadores","Cordy","Hunters"],c:0},
            {q:"Quem é o líder dos Fireflies?",a:["Marlene","Owen","Isaac","Joel"],c:0},
        ],
        dificil:[
            {q:"Qual é o verdadeiro nome da Abby?",a:["Abigail","Abby","Ann","Ava"],c:0},
            {q:"Quem mata o Joel?",a:["Abby","Owen","Tommy","Marlene"],c:0},
            {q:"Quem salva Ellie no hospital?",a:["Joel","Tommy","Abby","Henry"],c:0},
        ]
    },

    "Harry Potter":{
        facil:[
            {q:"Quem é o protagonista?",a:["Harry","Ron","Draco","Snape"],c:0},
            {q:"Qual é a escola de magia?",a:["Hogwarts","Durmstrang","Beauxbatons","Ilvermorny"],c:0},
            {q:"Qual casa tem um leão?",a:["Grifinória","Sonserina","Corvinal","Lufa-Lufa"],c:0},
        ],
        medio:[
            {q:"Qual é o patrono do Harry?",a:["Cervo","Lobo","Texugo","Coruja"],c:0},
            {q:"Quem matou Dumbledore?",a:["Snape","Harry","Voldemort","Malfoy"],c:0},
            {q:"Quem é o padrinho do Harry?",a:["Sirius","Lupin","Snape","Molly"],c:0},
        ],
        dificil:[
            {q:"Qual é o nome verdadeiro de Voldemort?",a:["Tom Riddle","James Potter","Severus","Percy"],c:0},
            {q:"Quem destrói a taça da Lufa-Lufa?",a:["Hermione","Harry","Ron","Neville"],c:0},
            {q:"Quantas horcruxes existem?",a:["7","5","8","6"],c:0},
        ]
    },

    "Star Wars":{
        facil:[
            {q:"Quem é o Jedi principal?",a:["Luke","Vader","Han","Yoda"],c:0},
            {q:"Qual é a arma Jedi?",a:["Sabre","Blaster","Lanterna","Chicote"],c:0},
            {q:"Quem é o pai do Luke?",a:["Vader","Han","Ben","Yoda"],c:0},
        ],
        medio:[
            {q:"Quem treinou Anakin?",a:["Obi-Wan","Yoda","Luke","Windu"],c:0},
            {q:"Qual é o lado vermelho da força?",a:["Sith","Jedi","Gray","Ordem"],c:0},
            {q:"Quem lidera a Primeira Ordem?",a:["Kylo Ren","Vader","Luke","Leia"],c:0},
        ],
        dificil:[
            {q:"Quem matou o Darth Sidious?",a:["Vader","Luke","Yoda","Rey"],c:0},
            {q:"Quem criou os Stormtroopers?",a:["Império","República","Sith","Mandalore"],c:0},
            {q:"Qual planeta é destruído em Episódio IV?",a:["Alderaan","Hoth","Naboo","Kamino"],c:0},
        ]
    }
};

/* =========================================================
   SISTEMA DE TELAS
======================================================== */
const screens = {
    menu: document.getElementById("screen-menu"),
    diff: document.getElementById("screen-difficulty"),
    quiz: document.getElementById("screen-quiz"),
    final: document.getElementById("screen-final")
};

function showScreen(s){
    Object.values(screens).forEach(sc=>sc.classList.remove("active"));
    screens[s].classList.add("active");
}

/* =========================================================
   GERAR GRADE DE CATEGORIAS
======================================================== */
const categoryGrid = document.getElementById("categoryGrid");

categories.forEach(cat=>{
    const div = document.createElement("div");
    div.className = "card";
    div.tabIndex = 0;
    div.innerHTML = `<h3>${cat}</h3>`;
    div.onclick = ()=>selectCategory(cat);
    categoryGrid.appendChild(div);
});

/* =========================================================
   LÓGICA DO QUIZ
======================================================== */
let selectedCategory = "";
let selectedDifficulty = "";
let currentQuestions = [];
let currentIndex = 0;
let score = 0;

function selectCategory(cat){
    selectedCategory = cat;
    showScreen("diff");
}

document.querySelectorAll(".diff").forEach(btn=>{
    btn.onclick = ()=>{
        selectedDifficulty = btn.dataset.diff;
        startQuiz();
    };
});

function startQuiz(){
    score = 0;
    currentIndex = 0;

    currentQuestions = questions[selectedCategory][selectedDifficulty];
    updateQuizHeader();
    loadQuestion();

    showScreen("quiz");
}

function updateQuizHeader(){
    document.getElementById("categoryBadge").textContent = selectedCategory;
    document.getElementById("difficultyBadge").textContent = selectedDifficulty;
}

function loadQuestion(){
    const q = currentQuestions[currentIndex];

    document.getElementById("qText").textContent = q.q;
    document.getElementById("qNumber").textContent = `Pergunta ${currentIndex+1} de 3`;
    document.getElementById("current").textContent = currentIndex+1;
    document.getElementById("score").textContent = score;

    const optDiv = document.getElementById("options");
    optDiv.innerHTML = "";

    // Criar array de alternativas com identificação
    let answers = q.a.map((text, index) => ({
        text: text,
        isCorrect: index === q.c
    }));

    // EMBARALHAR respostas
    answers = answers.sort(() => Math.random() - 0.5);

    // Renderizar respostas embaralhadas
    answers.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "option";
        btn.textContent = opt.text;

        btn.onclick = () => {
            if(opt.isCorrect){
                btn.classList.add("correct");
                score += 10;
            } else {
                btn.classList.add("wrong");

                // salvar erro
                wrongAnswers.push({
                    pergunta: q.q,
                    correta: q.a[q.c],
                    escolhida: opt.text
                });
            }

            setTimeout(nextQuestion, 700);
        };

        optDiv.appendChild(btn);
    });
}

function nextQuestion(){
    currentIndex++;
    if(currentIndex >= 3){
        endQuiz();
    } else {
        loadQuestion();
    }
}

function endQuiz(){
    document.getElementById("finalScore").innerHTML =
        `<h3>Você fez <strong>${score}</strong> pontos!</h3>`;

    showScreen("final");
}

document.getElementById("backToMenu").onclick = ()=>showScreen("menu");
document.getElementById("btnBackDifficulty").onclick = ()=>showScreen("diff");
document.getElementById("restart").onclick = ()=>showScreen("menu");

/* =========================================================
   TEMA, CONTRASTE E FONTE
======================================================== */
document.getElementById("toggleTheme").onclick = ()=>{
    document.body.classList.toggle("light");
};

document.getElementById("contrastMode").onchange = (e)=>{
    document.body.classList.toggle("alt-contrast", e.target.checked);
};

document.getElementById("fontMode").onchange = (e)=>{
    document.body.classList.toggle("font-big", e.target.checked);
};
function endQuiz(){
    let html = `<h3>Você fez <strong>${score}</strong> pontos!</h3>`;

    if(wrongAnswers.length === 0){
        html += `<p class="success">Você não errou nenhuma pergunta! 🔥</p>`;
    } else {
        html += `<h3>Você errou <strong>${wrongAnswers.length}</strong> pergunta(s):</h3>`;

        wrongAnswers.forEach(err=>{
            html += `
                <div class="error-box">
                    <p><strong>Pergunta:</strong> ${err.pergunta}</p>
                    <p><strong>Correta:</strong> ${err.correta}</p>
                    <p><strong>Você respondeu:</strong> ${err.escolhida}</p>
                </div>
            `;
        });
    }

    document.getElementById("finalScore").innerHTML = html;

    showScreen("final");

    // limpar para próxima rodada
    wrongAnswers = [];
}
