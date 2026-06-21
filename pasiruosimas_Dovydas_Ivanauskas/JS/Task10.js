

"use strict";

const employees = [
  { name: "Jonas", department: "IT", salary: 2000 },
  { name: "Ona", department: "HR", salary: 1800 },
  { name: "Petras", department: "IT", salary: 2200 },
  { name: "Greta", department: "HR", salary: 2100 }
];

const byDepartment = [...employees].sort((a, b) =>
  a.department > b.department
    ? 1
    : a.department < b.department
    ? -1
    : 0
);

const bySalaryDesc = [...employees].sort((a, b) =>
  b.salary > a.salary
    ? 1
    : b.salary < a.salary
    ? -1
    : 0
);

console.log(byDepartment);
console.log(bySalaryDesc);




// ## 10. Sort by criteria

// Given:

// ```js
// const employees = [
//   { name: "Jonas", department: "IT", salary: 2000 },
//   { name: "Ona", department: "HR", salary: 1800 },
//   { name: "Petras", department: "IT", salary: 2200 },
//   { name: "Greta", department: "HR", salary: 2100 }
// ];
// ```

// Write functions to Sort:

// 1. Employees by `department` **alphabetically**.
// 2. Employees by `salary` **descending**.

// Return the sorted arrays.

// ---