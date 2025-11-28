const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Nota 1: ', (n1) => {
  rl.question('Nota 2: ', (n2) => {
    rl.question('Nota 3: ', (n3) => {
      rl.question('Nota 4: ', (n4) => {
        
        let media = (parseFloat(n1) + parseFloat(n2) + parseFloat(n3) + parseFloat(n4)) / 4;
        
        console.log('Média: ' + media);
        
        rl.close();
      });
    });
  });
});