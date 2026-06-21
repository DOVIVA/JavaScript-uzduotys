function frog(m, n) {
  let g = n / 1000;

  if (g * m > 5) {
    console.log("varliu stebejimui pakanka");
  } else {
    console.log("varliu stebejimui per mazai");
  }
  return g;
}
frog(100, 1000); // "varliu stebejimui pakanka"
// frog(75, 50); // "varliu stebejimui per mazai"
