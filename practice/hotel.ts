let paid = 0;
let nights = 0;

while (paid < 5000) {
  paid += 2000;
  nights++;
}

console.log(`${nights} nights, Rs ${paid}`);
// Output: 3 nights, Rs 6000
