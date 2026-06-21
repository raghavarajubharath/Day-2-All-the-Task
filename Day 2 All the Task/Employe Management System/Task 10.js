// Task 10: User Interaction

// Step 1: Ask Employee Name
let employeeName = prompt("Enter Employee Name:");

// Step 2: Ask Employee Age
let employeeAge = prompt("Enter Employee Age:");

// Step 3: Ask for confirmation to join
let wantsToJoin = confirm("Do you want to join our company?");

// Step 4: Based on confirm() result (true = OK, false = Cancel)
if (wantsToJoin) {
  alert(`Welcome ${employeeName}`);
} else {
  alert(`Thank You`);
}

// Optional: log details to console as well
console.log(`Employee Name : ${employeeName}`);
console.log(`Employee Age  : ${employeeAge}`);
console.log(`Joining       : ${wantsToJoin}`);