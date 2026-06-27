let musicas = [];

let ordemBpmCrescente = true;
let ordemAnoCrescente = true;
let ordenarPor = "bpm";

// ===============================
// CARREGA CSV
// ===============================
fetch("repertorio.csv")
    .then(res => res.text())
    .then(texto => {

        let linhas = texto.trim().split("\n");

        for (let i = 1; i < linhas.length; i++) {

            let col = linhas[i].split(",");

            musicas.push({
                musica: col[0],
                artista: col[1],
                tom: col[2],
                bpm: Number(col[3]),
                ano: Number(col[4]),
                estilo: col[5]?.trim()
            });
        }

        preencherEstilos();
        filtrar();
    });


// ===============================
// FILTRAR + ORDENAR
// ===============================
function filtrar() {

    let texto = document.getElementById("filtroMusica").value.toLowerCase();
    let artista = document.getElementById("filtroArtista").value.toLowerCase();
    let estilo = document.getElementById("filtroEstilo").value;

    let bpmMin = document.getElementById("bpmMin").value;
    let bpmMax = document.getElementById("bpmMax").value;

    let anoMin = document.getElementById("anoMin").value;
    let anoMax = document.getElementById("anoMax").value;

    let resultado = musicas.filter(m => {

        let okMusica = m.musica.toLowerCase().includes(texto);
        let okArtista = m.artista.toLowerCase().includes(artista);
        let okEstilo = !estilo || m.estilo === estilo;

        let okBpm = true;
        if (bpmMin) okBpm = m.bpm >= Number(bpmMin);
        if (bpmMax) okBpm = okBpm && m.bpm <= Number(bpmMax);

        let okAno = true;
        if (anoMin) okAno = m.ano >= Number(anoMin);
        if (anoMax) okAno = okAno && m.ano <= Number(anoMax);

        return okMusica && okArtista && okEstilo && okBpm && okAno;
    });

    // =========================
    // ORDENAÇÃO GLOBAL
    // =========================
    resultado = resultado.sort((a, b) => {

        if (ordenarPor === "ano") {
            return ordemAnoCrescente
                ? a.ano - b.ano
                : b.ano - a.ano;
        }

        return ordemBpmCrescente
            ? a.bpm - b.bpm
            : b.bpm - a.bpm;
    });

    mostrarTabela(resultado);
}


// ===============================
// MOSTRAR TABELA
// ===============================
function mostrarTabela(lista) {

    document.getElementById("resultado").innerHTML = lista.map(m => `
        <tr>
            <td>${m.musica}</td>
            <td>${m.artista}</td>
            <td>${m.tom}</td>
            <td>${m.bpm}</td>
            <td>${m.ano}</td>
            <td>${m.estilo}</td>
            <td>
                <button onclick="verSimilares('${m.musica}')">
                    Similares
                </button>
            </td>
        </tr>
    `).join("");
}


// ===============================
// ESTILOS
// ===============================
function preencherEstilos() {

    let select = document.getElementById("filtroEstilo");

    let estilos = [...new Set(musicas.map(m => m.estilo))];

    estilos.forEach(e => {
        select.innerHTML += `<option value="${e}">${e}</option>`;
    });
}


// ===============================
// SIMILARES
// ===============================
function verSimilares(nome) {

    let base = musicas.find(m => m.musica === nome);
    if (!base) return;

    let resultado = musicas.filter(m =>
        m.estilo === base.estilo &&
        m.bpm >= base.bpm - 20 &&
        m.bpm <= base.bpm + 20
    );

    mostrarTabela(resultado);
}


// ===============================
// TOGGLE BPM
// ===============================
function toggleBpm() {

    ordenarPor = "bpm";
    ordemBpmCrescente = !ordemBpmCrescente;

    document.getElementById("btnBpm").innerText =
        ordemBpmCrescente ? "BPM ↑" : "BPM ↓";

    filtrar();
}


// ===============================
// TOGGLE ANO
// ===============================
function toggleAno() {

    ordenarPor = "ano";
    ordemAnoCrescente = !ordemAnoCrescente;

    document.getElementById("btnAno").innerText =
        ordemAnoCrescente ? "ANO ↑" : "ANO ↓";

    filtrar();
}


// ===============================
// DEBOUNCE
// ===============================
let timeout;

function filtrarDebounced() {
    clearTimeout(timeout);
    timeout = setTimeout(filtrar, 120);
}


// ===============================
// EVENTOS
// ===============================
document.getElementById("filtroMusica").addEventListener("input", filtrarDebounced);
document.getElementById("filtroArtista").addEventListener("input", filtrarDebounced);

document.getElementById("bpmMin").addEventListener("input", filtrarDebounced);
document.getElementById("bpmMax").addEventListener("input", filtrarDebounced);

document.getElementById("anoMin").addEventListener("input", filtrarDebounced);
document.getElementById("anoMax").addEventListener("input", filtrarDebounced);

document.getElementById("filtroEstilo").addEventListener("change", filtrar);