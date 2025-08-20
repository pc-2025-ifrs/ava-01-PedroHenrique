//MDC

function mdc(a, b) {
if (isNaN(a) || isNaN(b)) {
return "Ops! Parece que um dos valores não é um número";
} else if (!Number.isInteger(a) || !Number.isInteger(b)) {
return "Hmm... só rola calcular MDC de números inteiros, beleza?";
} else if (a === 0 && b === 0) {
return "Não dá pra calcular o MDC de dois zeros, que viagem!";
} else if (a === 0) {
return `O MDC é ${Math.abs(b)}, já que um dos números é zero`;
} else if (b === 0) {
return `O MDC é ${Math.abs(a)}, já que um dos números é zero`;
}

a = Math.abs(a);
b = Math.abs(b);

let menor = Math.min(a, b);
let mdcFinal = 1;

for (let i = 1; i <= menor; i++) {
if (a % i === 0 && b % i === 0) {
mdcFinal = i;
}
}

if (a === b) {
return `Olha só, os números são iguais! Então o MDC de ${a} e ${b} é ${a}`;
}

return `Achamos! O MDC de ${a} e ${b} é ${mdcFinal}`;



//MMC
function mmc(a, b) {

  if (isNaN(a) || isNaN(b)) {
    return "Erro: entradas inválidas (não são números)";
  }

 
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    return "Erro: o MMC só pode ser calculado para números inteiros";
  }

 
  if (a === 0 && b === 0) {
    return "MMC não definido (ambos os números são 0)";
  }

 
  if (a === 0 || b === 0) {
    return "O MMC é 0 (um dos números é 0)";
  }

 
  a = Math.abs(a);
  b = Math.abs(b);

 
  if (a === b) {
    return O MMC de ${a} e ${b} é ${a} (números iguais);
  }

 
  if (a % b === 0) {
    return O MMC de ${a} e ${b} é ${a} (pois ${a} é múltiplo de ${b});
  }
  if (b % a === 0) {
    return O MMC de ${a} e ${b} é ${b} (pois ${b} é múltiplo de ${a});
  }

  let maior = Math.max(a, b);
  for (let i = maior; ; i++) {
    if (i % a === 0 && i % b === 0) {
      return O MMC de ${a} e ${b} é ${i};
    }
  }
}
