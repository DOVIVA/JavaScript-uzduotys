function greitis () {
let auto_greitis = 60;
let valanda_sekundemis = 60 * 60;
let km_metrais = 1000;
let atstumas_metrais = 264;

 let greitis_ms = (( auto_greitis * km_metrais ) / valanda_sekundemis);
let laikas = atstumas_metrais / greitis_ms;

return { laikas };
}

let result = greitis ();

console.log("Auto tuneliu pervaziuos", result.laikas, "s");