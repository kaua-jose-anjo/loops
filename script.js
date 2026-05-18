
let soma = 0;

// O loop começa em 1 e vai até 10, aumentando de 1 em 1 (i++)
for (let i = 1; i <= 10; i++) {
    soma = soma + i; // Soma o número atual (i) ao total acumulado
    alert(`Somando ${i}, o total atual é: ${soma}`);
}
// Exibe o resultado final após terminar todas as iterações
alert(`A soma final de todos os números de 1 até 10 é: ${soma}`);