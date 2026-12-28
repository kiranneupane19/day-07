const seats = 0;
const guide = "";
const people: number = 4;

console.log(seats || "not counted yet");
// Output: "not counted yet"

console.log(seats ?? "not counted yet");
// Output: 0

console.log(guide || "no guide");
// Output: "no guide"

console.log(people > 3 ? "big group" : "small group");
// Output: "big group"
