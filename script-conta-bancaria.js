let saldoConta = localStorage.getItem('saldoConta')

if (saldoConta === null) {
    saldoConta = 0
} else {
    saldoConta = Number(saldoConta)
}

let valorDeposito = 0

let saldo_conta = document.getElementById('saldo-conta')

function atualizarSaldo() {
    saldo_conta.textContent = saldoConta.toLocaleString('pt-br', {
        style: 'currency',
        currency: 'BRL'
    })
}

atualizarSaldo()


let botaoDepositar = document.getElementById('depositar-saldo')

botaoDepositar.addEventListener('click', cliqueDepositar)

function cliqueDepositar() {
    let addValor = prompt('Valor a depositar R$:')
    let valorDeposito = parseFloat(addValor)

    if (isNaN(valorDeposito) || valorDeposito <= 0) {
        alert('Valor inválido')
        return
    }

    saldoConta += valorDeposito

    localStorage.setItem('saldoConta', saldoConta)
    atualizarSaldo()
}

let pagarConta = document.getElementById('pagar-conta')
pagarConta.addEventListener('click', cliquePagarConta)

function cliquePagarConta() {
    let valorConta = prompt('Valor da conta R$:')
    let valorPagamento = parseFloat(valorConta)

    if (isNaN(valorPagamento) || valorPagamento <= 0) {
        alert('Valor inválido')
        return
    }

    saldoConta -= valorPagamento

    localStorage.setItem('saldoConta', saldoConta)
    atualizarSaldo()
}



