// Task 9: Comparison Checker

console.log(10 == "10");   // true  -> == checks only VALUE, not type. "10" is converted to 10, so 10 == 10 is true

console.log(10 === "10");  // false -> === checks VALUE and TYPE. number 10 is not the same type as string "10"

console.log(20 != "20");   // false -> != checks only VALUE. "20" is converted to 20, so they are equal, hence "not equal" is false

console.log(20 !== "20");  // true  -> !== checks VALUE and TYPE. number 20 and string "20" are different types, so "not equal" is true

console.log(5 < 10);       // true  -> 5 is less than 10

console.log(15 >= 20);     // false -> 15 is NOT greater than or equal to 20

console.log(100 <= 100);   // true  -> 100 is equal to 100, so "less than or equal to" is true