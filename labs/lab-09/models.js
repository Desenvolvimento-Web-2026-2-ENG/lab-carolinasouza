export class Item {
    constructor(nome, preco, quantidade, categoria) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
        this.categoria = categoria ?? "Sem categoria definida";
    }

    getSubtotal() {
        return this.preco * this.quantidade;
    }
}

export class ControleOrcamento {
    constructor(limite) {
        this.limite = limite;
        this.itens = [];
    }

    adicionarItem(nome, preco, quantidade) {
        this.itens.push(new Item(nome, preco, quantidade, categoria));
    }

    desfazerUltimo() {
        this.itens.pop();
    }

    limparLista() {
        this.itens = [];
    }

    calcularTotal() {
        let soma = 0;

        for (const item of this.itens) {
            soma += item.getSubtotal();
        }

        return soma;
    }

    verificarOrcamento(total) {
        if (total > this.limite) {
            return "Orçamento estourado!";
        } else {
            return "Dentro do orçamento";
        }
    }
}
