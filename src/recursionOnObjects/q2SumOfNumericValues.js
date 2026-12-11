/*
 * Q2. Sum of All Numeric Values in a Nested Object
 * Level: Easy | 10–15 minutes
 *
 * Problem statement:
 * You are given a nested object. Return the sum of every value whose
 * type is number, no matter how deeply it is nested.
 *
 * Implement:
 *
 * function sumNumbers(obj) {
 *
 * }
 *
 * Requirements:
 *
 * 1. Return the sum (do not just print it).
 * 2. Go into nested objects at any depth.
 * 3. Only values with typeof === "number" are added.
 *    - Numeric strings like "50" are NOT numbers → ignore them.
 *    - Booleans (true / false) are NOT numbers → ignore them.
 * 4. null is not an object to go into and not a number → ignore it.
 * 5. An empty object contributes 0.
 * 6. Do not mutate the input object.
 *
 * Follow-up (optional):
 *    - Also handle arrays: { scores: [10, 20, { bonus: 5 }] } → 35
 *    - Ignore NaN (typeof NaN === "number", but it should not be added).
 *
 * Expected output:
 *
 * sumNumbers(cart);   // 57327
 *
 * (501 + 24 + 55000 + 1 + 799 + 2 + 1000)
 *
 * sumNumbers({});     // 0
 */

const cart = {
  id: 501,
  user: {
    name: "Aman",
    age: 24,
    isPrime: true,
  },
  items: {
    laptop: { price: 55000, qty: 1 },
    mouse: { price: 799, qty: 2 },
  },
  discount: {
    code: "SAVE10",
    amount: 1000,
  },
  shipping: {
    charge: "50",
    tracking: NaN,
  },
  meta: {},
};

const sumOfNumbers = (obj)=>{

  let sum = 0;
  const keys = Object.keys(obj);

  for(const key of keys){
    if(obj[key]!== null && typeof obj[key]==='object'){
      sum += sumOfNumbers(obj[key]);
    }else if(typeof obj[key]=== 'number' && !Number.isNaN(obj[key])){
      sum+=obj[key];
    }
  }

  return sum;

}

console.log("sumOfNumbers" , sumOfNumbers(cart))

