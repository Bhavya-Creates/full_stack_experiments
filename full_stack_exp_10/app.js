const readline = require("readline");

// Array to store employees
let employees = [];

// Setup CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Show the main menu
function showMenu() {
  console.log("\n--- Employee Management System ---");
  console.log("1. Add Employee");
  console.log("2. View Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");
  rl.question("Choose an option: ", handleMenu);
}

// Handle menu options
function handleMenu(choice) {
  switch (choice) {
    case "1": // Add employee
      rl.question("Enter Name: ", (name) => {
        rl.question("Enter Age: ", (age) => {
          rl.question("Enter Role: ", (role) => {
            employees.push({ name, age, role });
            console.log("✅ Employee Added!");
            showMenu();
          });
        });
      });
      break;

    case "2": // View employees
      console.log("\n📋 Employees:");
      if (employees.length === 0) {
        console.log("No employees found.");
      } else {
        employees.forEach((e, i) =>
          console.log(`${i + 1}. ${e.name}, Age: ${e.age}, Role: ${e.role}`)
        );
      }
      showMenu();
      break;

    case "3": // Update employee
      rl.question("Enter Employee Number to Update: ", (num) => {
        let i = parseInt(num) - 1;
        if (employees[i]) {
          rl.question("New Name: ", (n) => {
            rl.question("New Age: ", (a) => {
              rl.question("New Role: ", (r) => {
                employees[i] = { name: n, age: a, role: r };
                console.log("✏️ Employee Updated!");
                showMenu();
              });
            });
          });
        } else {
          console.log("❌ Invalid Employee Number.");
          showMenu();
        }
      });
      break;

    case "4": // Delete employee
      rl.question("Enter Employee Number to Delete: ", (num) => {
        let i = parseInt(num) - 1;
        if (employees[i]) {
          employees.splice(i, 1);
          console.log("🗑️ Employee Deleted!");
        } else {
          console.log("❌ Invalid Employee Number.");
        }
        showMenu();
      });
      break;

    case "5": // Exit
      console.log("👋 Exiting...");
      rl.close();
      break;

    default:
      console.log("❌ Invalid Option. Please enter 1-5.");
      showMenu();
  }
}

// Start the CLI
showMenu();
