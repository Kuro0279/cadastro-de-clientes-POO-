

export class Conta {
    #nome;
    #email;
    #id;
    constructor(nome, email, id) {
        this.#nome = nome;
        this.#email = email;
    }
    get infoConta() {
        return [this.#nome, this.#email, this.#id]
    }
}