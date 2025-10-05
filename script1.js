function selecionarMusica() {
    const escolha = parseInt(document.getElementById('musica').value);
    let genero = '';

    switch(escolha) {
      case 1:
        genero = 'Rock';
        break;
      case 2:
        genero = 'Pop';
        break;
      case 3:
        genero = 'Hip Hop';
        break;
      case 4:
        genero = 'Eletrônica';
        break;
      case 5:
        genero = 'Jazz';
        break;
      case 6:
        genero = 'Clássica';
        break;
      default:
        genero = null;
    }

    const resultado = document.getElementById('resultadoMusica');
    if (genero) {
      resultado.textContent = `Seu gênero musical preferido é: ${genero}`;
    } else {
      resultado.textContent = 'Opção inválida, por favor escolha um número entre 1 e 6.';
    }
  }