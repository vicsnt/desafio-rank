function calcularSaldo(vitorias, derrotas) {
  return vitorias - derrotas;
}

function classificarNivel(vitorias) {
  if (vitorias < 0) return "Inválido";
  if (vitorias <= 10) return "Ferro";
  else if (vitorias <= 20) return "Bronze";
  else if (vitorias <= 50) return "Prata";
  else if (vitorias <= 80) return "Ouro";
  else if (vitorias <= 90) return "Diamante";
  else if (vitorias <= 100) return "Lendário";
  else return "Imortal";
}

function gerarResumo(vitorias, derrotas) {
  const saldoVitorias = calcularSaldo(vitorias, derrotas);
  const nivel = classificarNivel(vitorias);
  console.log(`O Herói tem de saldo ${saldoVitorias} e está no nível de ${nivel}`);
}

// testes
gerarResumo(12, 3);
