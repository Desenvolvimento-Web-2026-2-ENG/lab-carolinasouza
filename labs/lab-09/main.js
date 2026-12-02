import { ControleOrcamento } from "../models.js"; 

const LIMITE = 100;
const controle = new ControleOrcamento(LIMITE);

function atualizarListaTela() {
    const listaTela = document.getElementById("lista");
    const statusListaTela = document.getElementById("status-orcamento");
    const descontoTela = document.getElementById("desconto");

    listaTela.innerHTML = "";

    controle.itens.forEach((item) => {
        const itemListaTela = document.createElement("li");
        itemListaTela.textContent = item.nome + " - " + item.quantidade + "x R$ " + item.preco.toFixed(2) + " (Subtotal: R$ " + item.getSubtotal().toFixed(2) + ")";
        listaTela.appendChild(itemListaTela);
    });

    const total = controle.calcularTotal();

    document.getElementById("qtd-itens").textContent = controle.itens.length;
    document.getElementById("total").textContent = "R$ " + total.toFixed(2);
    document.getElementById("saldo").textContent = "R$ " + (controle.limite - total).toFixed(2);
    statusListaTela.textContent = controle.verificarOrcamento(total);

    if (total > controle.limite) {
        statusListaTela.classList.add("alerta");
    } else {
        statusListaTela.classList.remove("alerta");
    }

    if (total > 150) {
        const totalComDesconto = total * 0.9;
        descontoTela.textContent = "Desconto de 10% aplicado! Total final: R$ " + totalComDesconto.toFixed(2);
    } else {
        descontoTela.textContent = "";
    }
}

document.getElementById("btn-adicionar").addEventListener("click", () => {
    const inputNome = document.getElementById("nome");
    const inputPreco = document.getElementById("preco");
    const inputQtd = document.getElementById("quantidade");
    const mensagemTela = document.getElementById("mensagem");

    const nome = inputNome.value.trim();
    const preco = parseFloat(inputPreco.value);
    const quantidade = parseInt(inputQtd.value);

    if (nome === "") {
        mensagemTela.textContent = "Informe o nome do item.";
        return;
    }

    if (isNaN(preco) || preco <= 0) {
        mensagemTela.textContent = "Informe um preço válido maior que zero.";
        return;
    }

    if (isNaN(quantidade) || quantidade < 1) {
        mensagemTela.textContent = "Informe uma quantidade válida (mínimo 1).";
        return;
    }

    mensagemTela.textContent = "";
    controle.adicionarItem(nome, preco, quantidade);
    atualizarListaTela();

    inputNome.value = "";
    inputPreco.value = "";
    inputQtd.value = "";
});

document.getElementById("btn-desfazer").addEventListener("click", () => {
    controle.desfazerUltimo();
    atualizarListaTela();
});

document.getElementById("btn-limpar").addEventListener("click", () => {
    controle.limparLista();
    atualizarListaTela();
});
