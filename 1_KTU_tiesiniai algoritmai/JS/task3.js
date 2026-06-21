
function taupykle () {
    let monetos_5_ct = 12 * 5;
    let monetos_20_ct = 5 * 20;
    let monetos_2_lt =  6 * 200;

    let viso_pinigu = (monetos_5_ct + monetos_20_ct + monetos_2_lt) / 100;

    return { viso_pinigu };
}

let result = taupykle ();

console.log("Taupykleje yra", result.viso_pinigu, "Lt.");