const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Digite o Salário: ', (salario) => {
  rl.question('Digite o Abono: ', (abono) => {
    
    let novoSalario = parseFloat(salario) + parseFloat(abono);
    
    console.log('Novo Salário: ' + novoSalario);
    
    rl.close();
  });
});