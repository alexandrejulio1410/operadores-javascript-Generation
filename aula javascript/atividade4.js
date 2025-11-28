const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Numero 1: ', (n1) => {
  rl.question('Numero 2: ', (n2) => {
    rl.question('Numero 3: ', (n3) => {
      rl.question('Numero 4: ', (n4) => {
        
        let diferenca = (parseFloat(n1) * parseFloat(n2)) - (parseFloat(n3) * parseFloat(n4));
        
        console.log('Diferença: ' + diferenca);
        
        rl.close();
      });
    });
  });
});