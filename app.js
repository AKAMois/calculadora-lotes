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