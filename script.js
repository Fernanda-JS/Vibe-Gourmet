// var nomeUser = prompt('Olá, qual o seu nome?');
// alert(
//   nomeUser +
//     ', estamos felizez em te receber em nosso site, seja bem vindo(a)!',
// );

function sendForm() {
  var nome = document.getElementById('nomeUser').value;
  var email = document.getElementById('emailUser').value;

  if (nome != '' && email != '') {
    if (email.includes('@')) {
      alert('Inscrição feita com sucesso!');
    } else {
      alert('É obrigatório informar o @ ao seu email.');
    }
  } else {
    alert('É necessario preencher todos os campos!');
  }
}
