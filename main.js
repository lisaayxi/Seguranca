const numeroSenha = document.querySelector('.parametro-senha__texto');
const campoSenha = document.querySelector('#campo-senha');
const botoes = document.querySelectorAll('.parametro-senha__botao');
const caixasSelecao = document.querySelectorAll('.checkbox');
const barraForca = document.querySelector('.forca');

const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
const numeros = '0123456789';
const simbolos = '!@#$%^&*()_+-=[]{}|;:,.<>?';

let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

function diminuiTamanho() {
    if (tamanhoSenha > 1) {
        tamanhoSenha--;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

function aumentaTamanho() {
    if (tamanhoSenha < 20) {
        tamanhoSenha++;
    }
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

function pegaConjuntoSelecionado() {
    const grupos = [];

    if (document.getElementById('maiusculo').checked) {
        grupos.push(letrasMaiusculas);
    }

    if (document.getElementById('minusculo').checked) {
        grupos.push(letrasMinusculas);
    }

    if (document.getElementById('numero').checked) {
        grupos.push(numeros);
    }

    if (document.getElementById('simbolo').checked) {
        grupos.push(simbolos);
    }

    return grupos.join('');
}

function calculaForca() {
    const gruposSelecionados = Array.from(caixasSelecao).filter((caixa) => caixa.checked);
    const quantidadeTipos = gruposSelecionados.length;
    let pontuacao = 0;

    if (tamanhoSenha >= 12) {
        pontuacao += 1;
    }

    if (tamanhoSenha >= 16) {
        pontuacao += 1;
    }

    if (quantidadeTipos >= 2) {
        pontuacao += 1;
    }

    if (quantidadeTipos >= 3) {
        pontuacao += 1;
    }

    if (quantidadeTipos >= 4) {
        pontuacao += 1;
    }

    barraForca.classList.remove('fraca', 'media', 'forte');

    if (pontuacao <= 2) {
        barraForca.classList.add('fraca');
    } else if (pontuacao <= 4) {
        barraForca.classList.add('media');
    } else {
        barraForca.classList.add('forte');
    }
}

function geraSenha() {
    const conjunto = pegaConjuntoSelecionado();

    if (!conjunto) {
        campoSenha.value = '';
        calculaForca();
        return;
    }

    let senha = '';

    for (let i = 0; i < tamanhoSenha; i++) {
        const indiceAleatorio = Math.floor(Math.random() * conjunto.length);
        senha += conjunto[indiceAleatorio];
    }

    campoSenha.value = senha;
    calculaForca();
}

botoes[0].onclick = diminuiTamanho;
botoes[1].onclick = aumentaTamanho;
caixasSelecao.forEach((caixa) => {
    caixa.addEventListener('change', geraSenha);
});

geraSenha();


