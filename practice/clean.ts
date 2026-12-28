const typed = "12,400";
let clean = "";

for (const sign of typed) {
  if (sign === ",") {
    continue;
  }
  clean += sign;
}

console.log(Number(clean) + 100);
// Output: 12500
