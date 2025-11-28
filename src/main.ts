import * as readline from 'readline';
import Mensagens from './mensagens';
import Multiplicacao from './multiplicacao';
import Soma from './soma';
import Subtracao from './subtracao';
import Dividir from './divisao';
import Potenciacao from './potenciacao';
import Radiciacao from './radiciacao';
import Bhaskara from './bhaskara';

let mensagens = new Mensagens()

let iniciar = () => {
  let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  leitor.question(`Quais são seus números e a operação desejada?\n`, (valor) => {
    let instrucoes = valor.split(' ')
    console.log(`Estas foram suas instruções: ${instrucoes}\n`)

    let operacao = instrucoes[instrucoes.length - 1]

    if (operacao === 'Bhaskara') {
      if (instrucoes.length < 4) {
        console.log("Uso correto: a b c Bhaskara\n")
      } else {
        const a = Number(instrucoes[0])
        const b = Number(instrucoes[1])
        const c = Number(instrucoes[2])

        const bh = new Bhaskara()
        const resultado = bh.calcular(a, b, c)

        if (resultado.length === 0)
          console.log("A equação não possui raízes reais.\n")
        else
          console.log(`As raízes são: x1 = ${resultado[0]}, x2 = ${resultado[1]}\n`)
      }

      leitor.close()
      mensagens.comoUsar()
      iniciar()
      return
    }

    let numero1 = Number(instrucoes[0])
    let numero2 = Number(instrucoes[1])

    switch (operacao) {
      case 'Somar':
        let calculo = new Soma()
        console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
        break;
      case 'Subtrair':
        calculo = new Subtracao()
        console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
        break;
      case 'Multiplicar':
        calculo = new Multiplicacao()
        console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`)
        break;
      case 'Dividir':
        calculo = new Dividir()
        console.log(`O resultado da operação é ${calculo.calcular(numero1, numero2)}\n`)
        break
      case 'Potenciação':
        calculo = new Potenciacao()
        console.log(`O resultado da operação é ${calculo.calcular(numero1, numero2)}\n`)
        break
      case 'Radiciação':
        calculo = new Radiciacao()
        console.log(`O resultado da operação é ${calculo.calcular(numero1, numero2)}\n`)
        break
      case 'Sair':
        console.log(`Até uma próxima, falou...`)
        break;
      default:
        console.log(`Operação não entendida :(`)
    }
    leitor.close()
    if (operacao != 'Sair') {
      mensagens.comoUsar()
      iniciar()
    }
  });
}
mensagens.boasVindas()
mensagens.listarOpcoes()
mensagens.comoUsar()
iniciar()