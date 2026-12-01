function calculadoraLotes(balance, riesgoPct, pipsStop, valorPip) {   
 if (!(balance > 0 && riesgoPct > 0 && pipsStop > 0 && valorPip > 0)) {
    return null;
}
    const dineroRiesgo = balance * (riesgoPct / 100);
    const lotes = dineroRiesgo / (pipsStop * valorPip);
    return Math.floor(lotes * 100) / 100;
}

function calcularLotes() {

document.getElementById('resultado').textContent = '';
    const balance = parseFloat(document.getElementById('balance').value);
    const riesgoPct = parseFloat(document.getElementById('riesgoPct').value);
    const pipsStop = parseFloat(document.getElementById('pipsStop').value);
    const valorPip = parseFloat(document.getElementById('valorPip').value);
    const lotes = calculadoraLotes(balance, riesgoPct, pipsStop, valorPip);
        if (lotes === null) {
    document.getElementById('resultado').textContent = 'Datos no válidos';
    return;
}
    document.getElementById('resultado').textContent = 'Lotes: ' + lotes;
}
function guardarTrade() {

    const fecha = document.getElementById('fecha').value;
    const entrada = parseFloat(document.getElementById('entrada').value);
    const salida = parseFloat(document.getElementById('salida').value);
    const rr = parseFloat(document.getElementById('rr').value);
    const par = document.getElementById('par').value;
    const resultadoTrade = parseFloat(document.getElementById('resultadoTrade').value);
    if (fecha === '' || par === '' || !(entrada > 0) || !(salida > 0) || Number.isNaN(rr) || Number.isNaN(resultadoTrade)) {
    return;
}
    const trade = {
        fecha: fecha,
        entrada: entrada,
        salida: salida,
        rr: rr,
        par: par,
        resultadoTrade: resultadoTrade}
        const trades = JSON.parse(localStorage.getItem('trades') || '[]');
    trades.push(trade);
    localStorage.setItem('trades', JSON.stringify(trades));
    console.log(trades);
    mostrarTrades();
}

function mostrarTrades() {
    const trades = JSON.parse(localStorage.getItem('trades') || '[]');
    const tbody = document.getElementById('cuerpoTabla');
    tbody.innerHTML = '';
    let total = 0;
    let sumaRR = 0;
    let ganadores = 0;
    let mejor = -Infinity;
    let peor = Infinity;

    trades.forEach((trade, i) => {
        const row = document.createElement('tr');
        const campos = [trade.fecha, trade.par, trade.entrada, trade.salida, trade.rr, trade.resultadoTrade];

        campos.forEach(valor => {
            const td = document.createElement('td');
            td.textContent = valor;
            row.appendChild(td);
        });

        const tdAccion = document.createElement('td');
        const boton = document.createElement('button');
        boton.textContent = 'Borrar';
        boton.className = 'btn btn-outline-danger btn-sm';
        boton.addEventListener('click', () => borrarTrade(i));
        tdAccion.appendChild(boton);
        row.appendChild(tdAccion);

        tbody.appendChild(row);
        total += trade.resultadoTrade;
        sumaRR += trade.rr;
        if (trade.resultadoTrade > 0) {
            ganadores++;
        }
        if (trade.resultadoTrade > mejor) {
            mejor = trade.resultadoTrade;
        }
        if (trade.resultadoTrade < peor) {
            peor = trade.resultadoTrade;
        }
    });

    const stats = document.getElementById('estadisticas');
    if (trades.length === 0) {
        stats.textContent = 'Aún no hay trades.';
        return;
    }
    const aciertos = ganadores / trades.length * 100;
    stats.textContent = 'Resultado total: ' + total.toFixed(2) + ' € | R:R medio: ' + (sumaRR / trades.length).toFixed(2) + ' | Aciertos: ' + aciertos.toFixed(0) + '% | Trades: ' + trades.length + ' | Mejor trade: ' + mejor.toFixed(2) + ' € | Peor trade: ' + peor.toFixed(2) + ' €';
}
function borrarTrade(i) {
    const trades = JSON.parse(localStorage.getItem('trades') || '[]');
    trades.splice(i, 1);
    localStorage.setItem('trades', JSON.stringify(trades));
    mostrarTrades();
}
mostrarTrades();
