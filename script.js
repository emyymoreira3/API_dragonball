
// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById('formulario-endereco');
const campoPersonagem = document.getElementById('campo-personagem');
const mensagemStatus = document.getElementById('mensagem-status');
const campoGenero = document.getElementById('campo-genero');
const campoKi = document.getElementById('campo-ki');
const campoMaxKi = document.getElementById('campo-maxki');
const campoRaca = document.getElementById('campo-raca');
const campoAfiliacao = document.getElementById('campo-afiliacao');
const imagemPersonagem = document.getElementById('imagem-personagem');

// 2. ESCUTA DO EVENTO DE SUBMISSÃO
form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    mensagemStatus.textContent = '';
    mensagemStatus.className = 'mensagem';

    // Sanitização: remove espaços desnecessários
    const nome = campoPersonagem.value.trim();

    if (nome.length === 0) {
        exibirMensagem('Digite o nome de um personagem.', 'erro');
        limparCampos();
        return;
    }

    const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

    try {
        exibirMensagem('Consultando personagem...', 'carregando');

        // 1º await: Aguarda a conexão com a API
        const resposta = await fetch(url);

        // 2º await: Converte o JSON em objeto JavaScript
        const dados = await resposta.json();

        // Verifica se o personagem foi encontrado
        if (!resposta.ok || dados.length === 0) {
            exibirMensagem('Personagem não encontrado.', 'erro');
            limparCampos();
            return;
        }

        // Preenchimento dos dados retornados pela API
        const personagem = dados[0];

        campoGenero.value = personagem.gender;
        campoKi.value = personagem.ki;
        campoMaxKi.value = personagem.maxKi;
        campoRaca.value = personagem.race;
        campoAfiliacao.value = personagem.affiliation;

        imagemPersonagem.src = personagem.image;
        imagemPersonagem.style.display = 'block';

        mensagemStatus.textContent = '';

    } catch (erro) {
        console.error('Falha de conexão com a API:', erro);
        exibirMensagem('Falha de conexão ao buscar o personagem.', 'erro');
        limparCampos();
    }
});

function limparCampos() {
    campoGenero.value = '';
    campoKi.value = '';
    campoMaxKi.value = '';
    campoRaca.value = '';
    campoAfiliacao.value = '';
    imagemPersonagem.src = '';
    imagemPersonagem.style.display = 'none';
}

function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;
}
