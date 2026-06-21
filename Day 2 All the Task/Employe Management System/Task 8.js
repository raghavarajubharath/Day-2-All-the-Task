// Task 8: Increment & Decrement

let visitors = 100;

console.log(`Increment & Decrement`);
console.log(`----------------------`);
console.log(`Initial Value      : ${visitors}`); // 100 (starting value)

// Pre Increment (++visitors): increases value FIRST, then returns the new value
console.log(`Pre Increment (++v): ${++visitors}`); // visitors becomes 101, prints 101

// Post Increment (visitors++): returns the CURRENT value first, then increases it
console.log(`Post Increment (v++): ${visitors++}`); // prints 101 (old value), visitors becomes 102

console.log(`Value after Post++  : ${visitors}`); // 102 (confirms the increment happened)

// Pre Decrement (--visitors): decreases value FIRST, then returns the new value
console.log(`Pre Decrement (--v) : ${--visitors}`); // visitors becomes 101, prints 101

// Post Decrement (visitors--): returns the CURRENT value first, then decreases it
console.log(`Post Decrement (v--): ${visitors--}`); // prints 101 (old value), visitors becomes 100

console.log(`Value after Post--  : ${visitors}`); // 100 (confirms the decrement happened)