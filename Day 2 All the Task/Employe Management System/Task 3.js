// Task 3: Company Object

const company = {
  companyName: "TechNova Solutions",
  location: "Hyderabad",
  employees: 150,
  technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
};

console.log(`Company Details`);
console.log(`----------------`);
console.log(`Company Name       : ${company.companyName}`);
console.log(`Location           : ${company.location}`);
console.log(`Second Technology  : ${company.technologies[1]}`);
console.log(`Total Technologies : ${company.technologies.length}`);