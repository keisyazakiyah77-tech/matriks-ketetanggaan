/* =====================================
   ELEMENT
===================================== */

const generateBtn =
document.getElementById("generateBtn");

const vertexInput =
document.getElementById("vertexInput");

const graphType =
document.getElementById("graphType");

const edgeInput =
document.getElementById("edgeInput");

const matrixContainer =
document.getElementById("matrixContainer");

const summaryContainer =
document.getElementById("summaryContainer");

const explanationContainer =
document.getElementById("explanationContainer");

const graphSvg =
document.getElementById("graphSvg");

const feedbackCard =
document.getElementById("feedbackCard");

const feedbackText =
document.getElementById("feedbackText");

/* =====================================
   EVENT
===================================== */

generateBtn.addEventListener(
    "click",
    generateGraphData
);

/* =====================================
   MAIN
===================================== */

function generateGraphData(){

    const vertexText =
    vertexInput.value.trim();

    const edgeText =
    edgeInput.value.trim();

    if(vertexText === ""){

        alert(
            "Masukkan daftar simpul terlebih dahulu."
        );

        return;
    }

    const vertices =
    vertexText
    .split(",")
    .map(v => v.trim())
    .filter(v => v !== "");

    if(vertices.length < 2){

        alert(
            "Minimal terdapat 2 simpul."
        );

        return;
    }

    const matrix =
    createMatrix(vertices.length);

    const edges =
    [];

    const degree =
    {};

    vertices.forEach(v => {
        degree[v] = 0;
    });

    if(edgeText !== ""){

        const lines =
        edgeText
        .split("\n")
        .map(line => line.trim())
        .filter(line => line !== "");

        lines.forEach(line => {

            const directed =
            graphType.value === "directed";
            
            const parts =
            line.split("-");
            
            if(parts.length !== 2) return;
            
            const from =
            parts[0].trim();
            
            const to =
            parts[1].trim();

            if(
                vertices.includes(from)
                &&
                vertices.includes(to)
            ){

                const i =
                vertices.indexOf(from);

                const j =
                vertices.indexOf(to);

                if(i === j){

    matrix[i][i] = 1;

}
else{

    if(directed){

    matrix[i][j] = 1;

}
else{

    matrix[i][j] = 1;
    matrix[j][i] = 1;

}

}

                degree[from]++;
                degree[to]++;

                if (directed) {
    edges.push({ from, to, directed });
} else {
    // hindari duplikat A-B dan B-A
    const exists = edges.some(
        e =>
            (e.from === from && e.to === to) ||
            (e.from === to && e.to === from)
    );

    if (!exists) {
        edges.push({ from, to, directed });
    }
}
            }

        });

    }

    displaySummary(
        vertices,
        edges,
        degree,
        graphType.value
    );

    displayMatrix(
        vertices,
        matrix
    );

    displayExplanation(
        vertices,
        edges,
        matrix
    );

    drawGraph(
        vertices,
        edges
    );

    showFeedback(
        vertices,
        edges
    );

    scrollToResult();

}

/* =====================================
   MATRIX
===================================== */

function createMatrix(size){

    return Array(size)
    .fill(null)
    .map(() =>
        Array(size).fill(0)
    );

}

function displayMatrix(
    vertices,
    matrix
){

    let html = `
    <div class="card">

    <h2>
    Matriks Ketetanggaan
    </h2>

    <table class="result-table">
    `;

    html += "<tr><th></th>";

    vertices.forEach(v => {
        html += `<th>${v}</th>`;
    });

    html += "</tr>";

    matrix.forEach((row,index)=>{

        html += `
        <tr>
        <th>${vertices[index]}</th>
        `;

        row.forEach(value => {

            html += `
            <td>${value}</td>
            `;

        });

        html += "</tr>";

    });

    html += `
    </table>
    </div>
    `;

    matrixContainer.innerHTML =
    html;

}

/* =====================================
   SUMMARY
===================================== */

function displaySummary(
    vertices,
    edges,
    degree
){

    let degreeHTML = "";

    Object.keys(degree)
    .forEach(vertex => {

        degreeHTML += `
        <p>
        ${vertex} : ${degree[vertex]}
        </p>
        `;

    });

    summaryContainer.innerHTML = `

    <div class="summary-card">

        <h2>
        Ringkasan Graf
        </h2>

        <div class="summary-grid">

            <div class="summary-item">

                <h3>
                ${vertices.length}
                </h3>

                <p>Jumlah Simpul</p>

            </div>

            <div class="summary-item">

                <h3>
                ${edges.length}
                </h3>

                <p>Jumlah Hubungan</p>

            </div>

            <div class="summary-item">

                <h3>
                ${edges.length > 0 ? "Ada" : "Tidak Ada"}
                </h3>

                <p>Hubungan</p>

            </div>

        </div>

        <br>

        <h3>
        Derajat Simpul
        </h3>

        ${degreeHTML}

    </div>

    `;

}

/* =====================================
   EXPLANATION
===================================== */

function displayExplanation(
    vertices,
    edges,
    matrix
){

    let edgeList = "";

    edges.forEach(edge => {

        edgeList += `
        <li>
        ${edge.from}
        ↔
        ${edge.to}
        </li>
        `;

    });

    if(edgeList === ""){
        edgeList =
        "<li>Tidak ada hubungan.</li>";
    }

    let sampleExplain = "";

    outerLoop:
    for(let i=0;i<vertices.length;i++){

        for(let j=0;j<vertices.length;j++){

            if(i === j) continue;

            if(matrix[i][j] === 1){

                sampleExplain = `
                Karena simpul
                <strong>${vertices[i]}</strong>
                bertetangga dengan
                <strong>${vertices[j]}</strong>,
                maka nilai matriks
                bernilai
                <strong>1</strong>.
                `;

                break outerLoop;
            }

        }

    }

    explanationContainer.innerHTML = `

    <div class="card">

        <h2>
        Pembahasan
        </h2>

        <h3>
        Langkah 1
        </h3>

        <p>
        Sistem membaca seluruh simpul:
        <strong>
        ${vertices.join(", ")}
        </strong>
        </p>

        <br>

        <h3>
        Langkah 2
        </h3>

        <p>
        Sistem membaca hubungan:
        </p>

        <ul>
        ${edgeList}
        </ul>

        <br>

        <h3>
        Langkah 3
        </h3>

        <p>
        Matriks berukuran
        ${vertices.length}
        ×
        ${vertices.length}
        dibuat berdasarkan jumlah simpul.
        </p>

        <br>

        <h3>
        Langkah 4
        </h3>

        <p>
        ${sampleExplain}
        </p>

        <br>

        <h3>
        Kesimpulan
        </h3>

        <p>
        Nilai 1 menunjukkan adanya
        hubungan antar simpul,
        sedangkan nilai 0 menunjukkan
        tidak adanya hubungan.
        </p>

    </div>

    `;

}

/* =====================================
   SVG GRAPH
===================================== */

function drawGraph(
    vertices,
    edges
){

    graphSvg.innerHTML = "";

    function shortenLine(x1, y1, x2, y2, offset) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const length = Math.sqrt(dx * dx + dy * dy);

        const ratio = offset / length;

        return {
            x1: x1 + dx * ratio,
            y1: y1 + dy * ratio,
            x2: x2 - dx * ratio,
            y2: y2 - dy * ratio
        };
    }

    const defs = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "defs"
);

const marker = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "marker"
);

marker.setAttribute("id", "arrow");
marker.setAttribute("viewBox", "0 0 10 10");
marker.setAttribute("refX", "10");
marker.setAttribute("refY", "9");
marker.setAttribute("markerWidth", "6");
marker.setAttribute("markerHeight", "6");
marker.setAttribute("orient", "auto");

const path = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
);

path.setAttribute("d", "M0,0 L10,5 L0,10 Z");
path.setAttribute("fill", "#64748b");

marker.appendChild(path);
defs.appendChild(marker);
graphSvg.appendChild(defs);
 
    const width =
    graphSvg.clientWidth;

    const height =
    graphSvg.clientHeight;

    const centerX =
    width / 2;

    const centerY =
    height / 2;

    const radius =
    Math.min(width,height)
    / 2.8;

    const positions =
    {};

    vertices.forEach((vertex,index)=>{

        const angle =
        (2 * Math.PI * index)
        / vertices.length;

        const x =
        centerX +
        radius *
        Math.cos(angle);

        const y =
        centerY +
        radius *
        Math.sin(angle);

        positions[vertex] = {
            x,
            y
        };

    });

    /* EDGE */

    edges.forEach(edge => {

    const p1 = positions[edge.from];
    const p2 = positions[edge.to];

    const reverseEdge =
    edges.find(
        e =>
            e.from === edge.to &&
        e.to === edge.from
    );

    /* SELF LOOP */

    if(edge.from === edge.to){

        const loop =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        const x = p1.x;
        const y = p1.y;

        const d = `
        M ${x} ${y-28}
        C ${x+40} ${y-70},
          ${x-40} ${y-70},
          ${x} ${y-28}
        `;

        loop.setAttribute("d", d);

        loop.setAttribute("fill", "none");

        loop.setAttribute(
            "class",
            "edge"
        );
        
    if(edge.directed){

        loop.setAttribute(
            "marker-end",
            "url(#arrow)"
        );

    }

        graphSvg.appendChild(loop);

    }

    else{

        const line =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.setAttribute(
            "x1",
            p1.x
        );

        line.setAttribute(
            "y1",
            p1.y
        );

        let startX = p1.x;
        let startY = p1.y;

        let endX = p2.x;
        let endY = p2.y;

    if (
            reverseEdge &&
            edge.from !== edge.to
    ) {

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;

        const len = Math.sqrt(dx*dx + dy*dy);

        const offset = 18;

        const perpX = -dy / len;
        const perpY = dx / len;

        startX += perpX * offset;
        startY += perpY * offset;

        endX += perpX * offset;
        endY += perpY * offset;
    }

        const adjusted = shortenLine(
    startX,
    startY,
    endX,
    endY,
    35
);

line.setAttribute("x1", adjusted.x1);
line.setAttribute("y1", adjusted.y1);
line.setAttribute("x2", adjusted.x2);
line.setAttribute("y2", adjusted.y2);

        line.setAttribute(
            "class",
            "edge"
        );
        
    if(edge.directed){

        line.setAttribute(
            "marker-end",
            "url(#arrow)"
        );

    }
        
        graphSvg.appendChild(line);
    
    }

});

    /* NODE */

    vertices.forEach(vertex => {

        const p =
        positions[vertex];

        const circle =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "circle"
        );

        circle.setAttribute(
            "cx",
            p.x
        );

        circle.setAttribute(
            "cy",
            p.y
        );

        circle.setAttribute(
            "r",
            28
        );

        circle.setAttribute(
            "class",
            "node"
        );

        graphSvg.appendChild(circle);

        const text =
        document.createElementNS(
            "http://www.w3.org/2000/svg",
            "text"
        );

        text.setAttribute(
            "x",
            p.x
        );

        text.setAttribute(
            "y",
            p.y
        );

        text.setAttribute(
            "class",
            "node-label"
        );

        text.textContent =
        vertex;

        graphSvg.appendChild(text);

    });

}

/* =====================================
   FEEDBACK
===================================== */

function showFeedback(
    vertices,
    edges
){

    feedbackText.innerHTML = `

    Kamu berhasil membentuk
    Matriks Ketetanggaan Graf.

    <br><br>

    Jumlah Simpul :
    <strong>
    ${vertices.length}
    </strong>

    <br>

    Jumlah Hubungan :
    <strong>
    ${edges.length}
    </strong>

    <br><br>

    Terus tingkatkan kemampuan
    logika dan pemecahan masalahmu.

    `;

    feedbackCard
    .classList
    .remove("hidden");

}

/* =====================================
   SCROLL
===================================== */

function scrollToResult(){

    summaryContainer
    .scrollIntoView({

        behavior:"smooth"

    });

}