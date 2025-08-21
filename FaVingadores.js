const personagens = [
    {
        nome: "Steve Rogers",
        codinome: "Capitão America",
        armaPrincipal: "Escudo americano",
        armaSecundaria: "",
        velocidade: 75,
        forca: 75,
        resistencia: 80,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Thanos",
        codinome: "Thanos",
        armaPrincipal: "Manopla do infinito",
        armaSecundaria: "Força bruta",
        velocidade: 70,
        forca: 100,
        resistencia: 100,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Bruce Banner",
        codinome: "Hulk",
        armaPrincipal: "Força bruta",
        armaSecundaria: "Inteligência",
        velocidade: 73,
        forca: 100,
        resistencia: 96,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Tony Stark",
        codinome: "Homem de Ferro",
        armaPrincipal: "Armadura maneira",
        armaSecundaria: "Inteligência",
        velocidade: 90,
        forca: 84,
        resistencia: 82,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Natasha Romanoff",
        codinome: "Viúva Negra",
        armaPrincipal: "Armas de fogo",
        armaSecundaria: "Habilidades de espionagem",
        velocidade: 50,
        forca: 62,
        resistencia: 65,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Thor filho de Odin",
        codinome: "Thor, Deus do trovão",
        armaPrincipal: "Mjolnir",
        armaSecundaria: "Controle de raios",
        velocidade: 85,
        forca: 90,
        resistencia: 90,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Logan",
        codinome: "Wolverine",
        armaPrincipal: "Garras de Vibranium",
        armaSecundaria: "Super regeneração",
        velocidade: 80,
        forca: 88,
        resistencia: 100,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Surfista Prateado",
        codinome: "Surfista Prateado",
        armaPrincipal: "Prancha Prateada",
        armaSecundaria: "Poder Cosmico",
        velocidade: 100,
        forca: 90,
        resistencia: 90,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    },

    {
        nome: "Charles Xavier",
        codinome: "Professor Xavier",
        armaPrincipal: "Poder psiquico",
        armaSecundaria: "",
        velocidade: 10,
        forca: 93,
        resistencia: 10,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Velocidade: " + this.velocidade + "\n"
                + "Força: " + this.forca + "\n"
                + "Resistência: " + this.resistencia;
        }
    }
];

function compararPersonagens(p1,p2){
    console.log(p1.descricao());
    console.log("VS");
    console.log(p2.descricao());

    console.log("----");

    const atributos = ["velocidade", "forca", "resistencia"];
    if (p1.velocidade > p2.velocidade) {
        console.log(p1.codinome+" é mais rapido que "+p2.codinome);
    } else if (p2.velocidade > p1.velocidade) {
        console.log(p2.codinome+" é mais rapido que "+p1.codinome);
    } else {
        console.log("Ambos tem a mesma velocidade");
    }

    console.log("----");

    if (p1.forca > p2.forca) {
        console.log(p1.codinome+" é mais forte que "+p2.codinome);
    } else if (p2.forca > p1.forca) {
        console.log(p2.codinome+" é mais forte que "+p1.codinome);
    } else{
        console.log("Ambos tem a mesma força");
    }

    console.log("----");

    if (p1.resistencia > p2.resistencia) {
        console.log(p1.codinome+" é mais resistente que "+p2.codinome);
    } else if (p2.resistencia > p1.resistencia){
        console.log(p2.codinome+" é mais resistente que "+p1.codinome);
    }else{
        console.log("Ambos tem a mesma resistencia");
    }
}

for (let t = 0; t < personagens.length; t++) {
    for (let j = t + 1; j < personagens.length; j++) {
        compararPersonagens(personagens[t], personagens[j]);
        console.log("-------------------------------------------");
    }

}
