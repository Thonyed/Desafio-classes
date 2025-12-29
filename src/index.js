class heroi {
    constructor(classe, nome, idade) {
        this.classe = classe
        this.nome = nome
        this.idade = idade

        switch (this.classe) {
            case "Mago":
                this.tipoAtaque = "Magia";
                break;

            case "Guerreiro":
                this.tipoAtaque = "Espada";
                break;

            case "Monge":
                this.tipoAtaque = "Artes Marciais"
                break;
            default:
                this.tipoAtaque = "Shuriken"
        }
    }

    ataque() {

        console.log(`O ${this.classe} atacou usando ${this.tipoAtaque}`)
    }


}

let jaser = new heroi("Mago", "Jaser", "21")
let lele = new heroi("Monge", "Lele", "18")
let raissa = new heroi("Ninja", "Raissa", "16")




jaser.ataque()
lele.ataque()
raissa.ataque()