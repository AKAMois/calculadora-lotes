const API = "https://diario-trades-api.wasmer.app/api/trades";

async function obtenerTrades() {
  const respuesta = await fetch(API);
  return await respuesta.json();
}

function calculadoraLotes(balance, riesgoPct, pipsStop, valorPip) {
  if (!(balance > 0 && riesgoPct > 0 && pipsStop > 0 && valorPip > 0)) {
    return null;
  }
  const dineroRiesgo = balance * (riesgoPct / 100);
  const lotes = dineroRiesgo / (pipsStop * valorPip);
  return Math.floor(lotes * 100) / 100;
}

function calcularLotes() {
  document.getElementById("resultado").textContent = "";
  const balance = parseFloat(document.getElementById("balance").value);
  const riesgoPct = parseFloat(document.getElementById("riesgoPct").value);
  const pipsStop = parseFloat(document.getElementById("pipsStop").value);
  const valorPip = parseFloat(document.getElementById("valorPip").value);
  const lotes = calculadoraLotes(balance, riesgoPct, pipsStop, valorPip);
  if (lotes === null) {
    document.getElementById("resultado").textContent = "Datos no válidos";
    return;
  }
  document.getElementById("resultado").textContent = "Lotes: " + lotes;
}

async function guardarTrade() {
  const fecha = document.getElementById("fecha").value;
  const entrada = parseFloat(document.getElementById("entrada").value);
  const salida = parseFloat(document.getElementById("salida").value);
  const rr = parseFloat(document.getElementById("rr").value);
  const par = document.getElementById("par").value;
  const resultadoTrade = parseFloat(
    document.getElementById("resultadoTrade").value,
  );
  if (
    fecha === "" ||
    par === "" ||
    !(entrada > 0) ||
    !(salida > 0) ||
    Number.isNaN(rr) ||
    Number.isNaN(resultadoTrade)
  ) {
    return;
  }
  const trade = {
    fecha: fecha,
    entrada: entrada,
    salida: salida,
    rr: rr,
    par: par,
    resultado: resultadoTrade,
  };
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(trade),
  });
  mostrarTrades();
}

async function mostrarTrades() {
  const trades = await obtenerTrades();
  const tbody = document.getElementById("cuerpoTabla");
  tbody.innerHTML = "";
  let total = 0;
  let sumaRR = 0;
  let ganadores = 0;
  let mejor = -Infinity;
  let peor = Infinity;

  trades.forEach((trade) => {
    const row = document.createElement("tr");
    const campos = [
      trade.fecha,
      trade.par,
      trade.entrada,
      trade.salida,
      trade.rr,
      trade.resultado,
    ];

    campos.forEach((valor) => {
      const td = document.createElement("td");
      td.textContent = valor;
      row.appendChild(td);
    });

    const tdAccion = document.createElement("td");
    const boton = document.createElement("button");
    boton.textContent = "Borrar";
    boton.className = "btn btn-outline-danger btn-sm";
    boton.addEventListener("click", () => borrarTrade(trade.id));
    tdAccion.appendChild(boton);
    row.appendChild(tdAccion);

    tbody.appendChild(row);
    const resultado = Number(trade.resultado);
    total += resultado;
    sumaRR += Number(trade.rr);
    if (resultado > 0) {
      ganadores++;
    }
    if (resultado > mejor) {
      mejor = resultado;
    }
    if (resultado < peor) {
      peor = resultado;
    }
  });

  const stats = document.getElementById("estadisticas");
  if (trades.length === 0) {
    stats.textContent = "Aún no hay trades.";
    return;
  }
  const aciertos = (ganadores / trades.length) * 100;
  stats.textContent =
    "Resultado total: " +
    total.toFixed(2) +
    " € | R:R medio: " +
    (sumaRR / trades.length).toFixed(2) +
    " | Aciertos: " +
    aciertos.toFixed(0) +
    "% | Trades: " +
    trades.length +
    " | Mejor trade: " +
    mejor.toFixed(2) +
    " € | Peor trade: " +
    peor.toFixed(2) +
    " €";
}

async function borrarTrade(id) {
  await fetch(API + "/" + id, {
    method: "DELETE",
    headers: { Accept: "application/json" },
  });
  mostrarTrades();
}

mostrarTrades();