const trukme = 45;
function pamokos() {
    let pir = 5;
    let ant = 6;
    let trec = 4;
    let ket = 5;
    let penkt = 4;

    let viso_pamoku = pir + ant + trec + ket + penkt;
    let viso_minuciu = viso_pamoku * trukme;

    return { viso_pamoku, viso_minuciu };
}

let result = pamokos();

console.log("Pamoku skaicius", result.viso_pamoku);
console.log("Minuciu suma", result.viso_minuciu);