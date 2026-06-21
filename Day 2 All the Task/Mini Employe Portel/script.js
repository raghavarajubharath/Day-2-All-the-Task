// ---------- Employee Object ----------
    const employee = {
      name: "Bharath",
      id: "EMP2015",
      department: "Development",
      experience: 3, // years
      basicSalary: 50000
    };

    // ---------- Skills Array ----------
    const skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

    // ---------- Company Object ----------
    const company = {
      name: "Stackly IT",
      location: "Banglore"
    };

    // ---------- Attendance ----------
    let attendance = 92;

    // ---------- Login Verification (prompt + confirm + alert) ----------
    let username = prompt("Enter Username:");
    let password = prompt("Enter Password:");

    // Logical AND (&&): both username and password must be correct
    let loginStatus = (username === "admin" && password === "12345") ? "Success" : "Failed";

    if (loginStatus === "Success") {
      alert(`Login Successful! Welcome ${employee.name}`);
    } else {
      alert(`Login Failed. Access Denied.`);
    }

    // Confirm: ask if they want to view the portal details
    let viewPortal = confirm("Do you want to view your Employee Portal?");

    if (loginStatus === "Success" && viewPortal) {

      // ---------- Experience Check (Ternary) ----------
      let experienceLevel = employee.experience >= 2 ? "Senior" : "Junior";

      // ---------- Bonus Calculation (Ternary) ----------
      let bonus = employee.experience >= 3 ? 5000 : 2000;

      // ---------- Salary Calculation ----------
      let finalSalary = employee.basicSalary + bonus;

      // ---------- Attendance / Exam Status (Ternary) ----------
      let examStatus = attendance >= 75 ? "Eligible" : "Not Eligible";

      // ---------- Final Console Output (Template Strings + console methods) ----------
      console.log(`==============================`);
      console.log(`      EMPLOYEE PORTAL`);
      console.log(`==============================`);
      console.log(``);
      console.log(`Employee Name : ${employee.name}`);
      console.log(``);
      console.log(`Employee ID   : ${employee.id}`);
      console.log(``);
      console.log(`Department    : ${employee.department}`);
      console.log(``);
      console.log(`Experience    : ${employee.experience} Years`);
      console.log(``);
      console.log(`Salary        : ₹${employee.basicSalary}`);
      console.log(``);
      console.log(`Bonus         : ₹${bonus}`);
      console.log(``);
      console.log(`Final Salary  : ₹${finalSalary}`);
      console.log(``);
      console.log(`Skills        : ${skills.join(", ")}`);
      console.log(``);
      console.log(`Attendance    : ${attendance}%`);
      console.log(``);
      console.log(`Exam Status   : ${examStatus}`);
      console.log(``);
      console.log(`Login Status  : ${loginStatus}`);
      console.log(``);
      console.log(`Company       : ${company.name}`);
      console.log(``);
      console.log(`Location      : ${company.location}`);

      // Extra console methods for demonstration
      console.table(employee);
      console.warn(`Experience Level: ${experienceLevel}`);

    } else {
      console.error(`Access Denied: Login failed or portal view declined.`);
    }