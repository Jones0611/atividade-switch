function selecionarTema() {
    const escolha = parseInt(document.getElementById('tema').value);
    let mensagem = '';

    switch(escolha) {
      case 1:
        mensagem = 'Você escolheu Tecnologia! Explore o mundo da inovação e programação.';
        break;
      case 2:
        mensagem = 'Você escolheu Esportes! Desenvolva suas habilidades em atividades físicas.';
        break;
      case 3:
        mensagem = 'Você escolheu Culinária! Aprenda novas receitas e técnicas de cozinha.';
        break;
      case 4:
        mensagem = 'Você escolheu Viagens! Descubra novos lugares e culturas pelo mundo.';
        break;
      default:
        mensagem = null;
    }

    const resultado = document.getElementById('resultadoTema');
    if (mensagem) {
      resultado.textContent = mensagem + ' Continue explorando e desenvolvendo suas habilidades nessa área!';
    } else {
      resultado.textContent = 'Opção inválida, por favor escolha um número entre 1 e 4.';
    }
  }