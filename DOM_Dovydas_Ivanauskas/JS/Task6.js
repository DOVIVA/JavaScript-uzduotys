
"use strict";

const data = {
  status: "ok",
  user: {
    id: 15,
    profile: {
      name: "Laura",
      email: "laura@example.com"
    },
    roles: ["user", "editor"]
  }
};

const {
  status,
  user: {
    id: userId,
    profile: { name },
    roles: [primaryRole]
  }
} = data;

console.log(status);      // ok
console.log(userId);      // 15
console.log(name);        // Laura
console.log(primaryRole); // user


// ## 6. Deep destructuring of nested objects

// Given:

// ```js
// const data = {
//   status: "ok",
//   user: {
//     id: 15,
//     profile: {
//       name: "Laura",
//       email: "laura@example.com"
//     },
//     roles: ["user", "editor"]
//   }
// };
// ```

// Using **destructuring**, extract:

// * `status`
// * `userId` (from `id`)
// * `name`
// * `primaryRole` (first element in `roles`)

// All as separate variables (no `data.` accesses allowed in your final code).

// ---