function marskineliai(a, b) {
  let count = 0;

  for (let i = a; i <= b; i++) {
    if (i % 6 === 0) {
      count++;
    }
  }
  return count;
}

// console.log(marskineliai(5, 24));  // veikia 4
console.log(marskineliai(31, 62)); // veikia 5

// lankytojai gauna po 1 kortele su sveikais teigiamais skaicias {intervalo pradzia ir pabaiga}
// laimi tie lankytojai, kuriu korteles skaicius dalinasi is 6
