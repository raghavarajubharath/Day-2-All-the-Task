// Task 4: Salary Calculator

let basicSalary = 30000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.10;
let finalSalary = totalSalary - tax;

console.log(`Salary Calculator`);
console.log(`-----------------`);
console.log(`Basic Salary  : ${basicSalary}`);
console.log(`Bonus         : ${bonus}`);
console.log(`Total Salary  : ${totalSalary}`);
console.log(`Tax (10%)     : ${tax}`);
console.log(`Final Salary  : ${finalSalary}`);