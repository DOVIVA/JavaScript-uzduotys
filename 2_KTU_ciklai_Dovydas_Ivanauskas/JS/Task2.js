function zingsniai(n) {
  let suplojo = 0;
  let spragtelejo = 0;

  for (let i = 1; i <= n; i++) {
    if (i % 10 === 0) {
      suplojo++;
    } else if (i % 10 === 5) {
      spragtelejo++;
    }
}
    return (
      "suplojimai" + "--" + suplojo + "-ir-" + "sprangtelejimai" + "--" + spragtelejo
    );
}
// console.log(zingsniai(15)); //suplojimai--1-ir-sprangtelejimai--2
console.log(zingsniai(426)); //suplojimai--42-ir-sprangtelejimai--43

// kai zingsniu suma baigiasi 0 - suploja 1 karta
// kai zingsniu suma baigiasi 5 - spragteli pirstais 1 karta
