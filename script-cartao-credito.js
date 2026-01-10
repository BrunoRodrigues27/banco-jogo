// Dados do cartão
let saldoCartao = 6200
let valoresPagar = 2459.77
let saldoDisponivel = saldoCartao - valoresPagar
let diaFechamento = 24
let diaVencimento = 1

// Captura de cada dados
let limiteTotal = document.getElementById('limitetotal')
let valoresaPagar = document.getElementById('valores-fatura')
let limiteDisponivel = document.getElementById('limitedisponivel')
let DiaDoFechamento = document.getElementById('dia-fechamento')
let DiaDoVencimento = document.getElementById('dia-vencimento')

// Muda os valores para monetário padrão brasileiro e exibe na tela
limiteTotal.textContent = saldoCartao.toLocaleString('pt-br', {
    style: 'currency',
    currency: 'BRL'
})

valoresaPagar.textContent = valoresPagar.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})

limiteDisponivel.textContent = saldoDisponivel.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
})

// Exibe as datas
DiaDoFechamento.textContent = diaFechamento
DiaDoVencimento.textContent = diaVencimento
