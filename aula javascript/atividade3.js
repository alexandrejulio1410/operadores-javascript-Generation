const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Salário Bruto: ', (bruto) => {
  rl.question('Adicional Noturno: ', (adicional) => {
    rl.question('Horas Extras: ', (horas) => {
      rl.question('Descontos: ', (descontos) => {
        
        let liquido = parseFloat(bruto) + parseFloat(adicional) + (parseFloat(horas) * 5) - parseFloat(descontos);
        
        console.log('Salário Líquido: ' + liquido);
        
        rl.close();
      });
    });
  });
});