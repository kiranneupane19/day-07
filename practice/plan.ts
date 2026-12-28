const trip = "Pokhara trip";
const people = 4;

const sitaPaid = 2400;
const hariPaid = 6000;
const gitaPaid = 4000;
const ramPaid = 0;

let total = 0;
total = total + sitaPaid;
total = total + hariPaid;
total = total + gitaPaid;
total = total + ramPaid;

const share = total / people;
const sitaBalance = sitaPaid - share;
const hariBalance = hariPaid - share;
const gitaBalance = gitaPaid - share;
const ramBalance = ramPaid - share;

console.log(`${trip}: ${people} people, Rs ${total} in all`);
console.log(`Each share: Rs ${share}`);
console.log(`Sita paid Rs ${sitaPaid}. Balance: Rs ${sitaBalance}`);
console.log(`Hari paid Rs ${hariPaid}. Balance: Rs ${hariBalance}`);
console.log(`Gita paid Rs ${gitaPaid}. Balance: Rs ${gitaBalance}`);
console.log(`Ram paid Rs ${ramPaid}. Balance: Rs ${ramBalance}`);

const check = sitaBalance + hariBalance + gitaBalance + ramBalance;
const message = "Balances add up to zero:";
console.log(message, check === 0);

// Ram's weekly payment plan
let remaining = Math.abs(ramBalance);
let weeks = 0;

while (remaining > 0) {
  const payment = Math.min(750, remaining);
  remaining -= payment;
  weeks++;

  console.log(`Week ${weeks}: Rs ${payment}, Remaining: Rs ${remaining}`);
}

console.log(`Total weeks: ${weeks}`);

// Output:
// Pokhara trip: 4 people, Rs 12400 in all
// Each share: Rs 3100
// Sita paid Rs 2400. Balance: Rs -700
// Hari paid Rs 6000. Balance: Rs 2900
// Gita paid Rs 4000. Balance: Rs 900
// Ram paid Rs 0. Balance: Rs -3100
// Balances add up to zero: true
// Week 1: Rs 750, Remaining: Rs 2350
// Week 2: Rs 750, Remaining: Rs 1600
// Week 3: Rs 750, Remaining: Rs 850
// Week 4: Rs 750, Remaining: Rs 100
// Week 5: Rs 100, Remaining: Rs 0
// Total weeks: 5
