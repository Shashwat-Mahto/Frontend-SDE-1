/*
 * Q3. Convert All String Values to Uppercase
 * Level: Easy → Intermediate | 15 minutes
 *
 * Problem statement:
 * You are given a nested object. Return a NEW object with the same shape,
 * where every string value (at any depth) is converted to uppercase.
 *
 * Implement:
 *
 * function toUpperCaseValues(obj) {
 *
 * }
 *
 * Requirements:
 *
 * 1. Return a new object, do NOT mutate the input.
 *    - After the call, the original object must be unchanged.
 * 2. Go into nested objects at any depth and keep the same structure.
 * 3. Only string values change. Keys stay as they are.
 * 4. Numbers, booleans and null are copied as-is.
 * 5. An empty object stays an empty object.
 *
 * Follow-up (optional):
 *    - Also handle arrays: ["react", "node"] → ["REACT", "NODE"]
 *      (the result must still be an array, not an object like { 0: ..., 1: ... }).
 *    - Make it generic: transformValues(obj, fn) that applies any function
 *      to every string, e.g. transformValues(obj, (s) => s.trim()).
 *
 * Expected output:
 *
 * toUpperCaseValues(profile);
 *
 * {
 *   name: "AMAN VERMA",
 *   age: 24,
 *   address: {
 *     city: "NEW DELHI",
 *     pincode: 110001,
 *     landmark: {
 *       near: "METRO STATION",
 *     },
 *   },
 *   isVerified: true,
 *   nickname: null,
 *   settings: {},
 * }
 *
 * console.log(profile.name);   // "Aman Verma"  ← original unchanged
 */

const profile = {
  name: "Aman Verma",
  age: 24,
  address: {
    city: "New Delhi",
    pincode: 110001,
    landmark: {
      near: "metro station",
    },
  },
  isVerified: true,
  nickname: null,
  settings: {},
};

const convertToUpperCase = (obj)=>{
  const keys = Object.keys(obj);
  const result = Array.isArray(obj) ? [] : {};
  for(const key of keys){
    if(obj[key]!==null && typeof obj[key] === 'object'){
      result[key] = convertToUpperCase(obj[key]);
    }else if(typeof obj[key] === 'string'){
      result[key] = obj[key].toUpperCase();
    }else{
      result[key] = obj[key];
    }
  }

  return result;
}

console.log("q3" , convertToUpperCase(profile))
