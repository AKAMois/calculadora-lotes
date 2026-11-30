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
}