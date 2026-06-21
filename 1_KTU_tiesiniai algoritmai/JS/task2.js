
function akvariumas() {
let zuvys = 5;
let diena = 3;
let dienu_suma = 3;

let trys_dienos = zuvys + ( diena * dienu_suma);

return { trys_dienos };
}

let result = akvariumas();

console.log("Po triju dienu gyvens:", result.trys_dienos);