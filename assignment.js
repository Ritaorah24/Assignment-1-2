//OLD ASSIGNMENT 
// // Question 3: Closures (Private Score Tracker)
function makeScoreTracker() {
  let total = 0; // private variable

  return {
    addScore(n) {
      total += n;
    },
    getTotal() {
      return total;
    },
    reset() {
      total = 0;
    }
  };
}

// // Demo
const tracker = makeScoreTracker();

tracker.addScore(10);
tracker.addScore(20);

console.log(tracker.getTotal()); 

tracker.reset();
console.log(tracker.getTotal()); 

/*
Explanation:

The variable "total" is private because it exists inside makeScoreTracker().
The returned functions (addScore, getTotal, reset) still have access to it
because of CLOSURE — they "remember" the environment where they were created.

This prevents direct access like tracker.total (which would be undefined).
*/

// Question 4: Higher-Order Function
function repeat(fn, times) {
  for (let i = 1; i <= times; i++) {
    fn(i);
  }
}

// Callback 1
repeat((i) => {
  console.log(`Hello ${i}`);
}, 3);

// Callback 2
repeat((i) => {
  console.log(i * i);
}, 4);

// /*
// Explanation:

// repeat() is a Higher-Order Function because:
// 1. It takes another function (fn) as an argument
// 2. It executes that function

// Any function that takes or returns another function is called a Higher-Order Function.
// */

// Question5: Mini Project - Student Report Card System 
//Add student
function addStudent(name, scores) {
  return { name, scores };
}

// Get average
function getAverage(scores) {
  const total = scores.reduce((sum, s) => sum + s, 0);
  return total / scores.length;
}

// Get letter grade
function getLetterGrade(avg) {
  if (avg >= 70) return "A";
  if (avg >= 60) return "B";
  if (avg >= 50) return "C";
  return "F";
}

// Generate report
function generateReport(student) {
  const avg = getAverage(student.scores);
  const grade = getLetterGrade(avg);
  const status = grade === "F" ? "Fail" : "Pass";

  console.log("----- Report Card -----");
  console.log(`Name: ${student.name}`);
  console.log(`Average: ${avg.toFixed(2)}`);
  console.log(`Grade: ${grade}`);
  console.log(`Status: ${status}`);
  console.log("------------------------\n");
}

// // Test Students
const s1 = addStudent("Ada", [80, 90, 85]);
const s2 = addStudent("Uche", [60, 65, 58]);
const s3 = addStudent("Emeka", [30, 40, 45]);

generateReport(s1);
generateReport(s2);
generateReport(s3);


// NEW ASSIGNMENT 
// Question 1: Fibonacci (USING RECURSION METHOD)

function fibonacci(n) {
  if (n < 0) {
    throw new Error("n must be a non-negative number");
  }

  if (n === 0) return 0;
  if (n === 1) return 1;

  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(0))
console.log(fibonacci(1))
console.log(fibonacci(6))
console.log(fibonacci(10))


// MINI BANK SYSTEM PROJECT
// 1. Calculate True Balance (WITHOUT mutating original)
const accounts = [
{ id: 1, owner: "Uche", balance: 5000, transactions: [200, -150, 500] },
{ id: 2, owner: "Ada", balance: 1200, transactions: [-300, 100, -50] },
{ id: 3, owner: "Emeka", balance: 8750, transactions: [1000, -200, 300] },
{ id: 4, owner: "Zara", balance: 300, transactions: [-100, -50, -80] },
];

function calculateFinalBalance(account) {
  const transactionSum = account.transactions.reduce(
    (sum, t) => sum + t,
    0
  );

  return account.balance + transactionSum;
}

// // 2. Richest Account Owner
function getRichestAccount(accounts) {
  let richest = null;
  let maxBalance = -Infinity;

  for (let acc of accounts) {
    const finalBalance = calculateFinalBalance(acc);

    if (finalBalance > maxBalance) {
      maxBalance = finalBalance;
      richest = acc.owner;
    }
  }

  return richest;
}

// // 3. Overdrawn Accounts
function getOverdrawnAccounts(accounts) {
  return accounts.filter(acc => calculateFinalBalance(acc) < 0);
}

// 4. Account Summary
function getAccountSummaries(accounts) {
  return accounts.map(acc => {
    const finalBalance = calculateFinalBalance(acc);

    let status = "healthy";
    if (finalBalance < 0) {
      status = "overdrawn";
    } else if (finalBalance < 500) {
      status = "low";
    }

    return {
      owner: acc.owner,
      finalBalance,
      status
    };
  });
}

// // 5. Total Money Across All Accounts
function getTotalMoney(accounts) {
  return accounts.reduce(
    (total, acc) => total + calculateFinalBalance(acc),
    0
  );
}

 console.log("Richest:", getRichestAccount(accounts));
console.log("Overdrawn:", getOverdrawnAccounts(accounts));
console.log("Summaries:", getAccountSummaries(accounts));
console.log("Total money:", getTotalMoney(accounts));   

