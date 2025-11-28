import Calculo from "./calculo"

export default class Dividir extends Calculo{
    calcular(num1: number, num2: number): number {
        return num1 / num2
    }
}