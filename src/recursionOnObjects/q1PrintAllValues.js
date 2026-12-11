/*
 * Q1. Print All Values of a Nested Object
 * Level: Easy | 10–15 minutes
 *
 * Problem statement:
 * You are given a nested object. Print every primitive value in it
 * (strings, numbers, booleans, null), no matter how deeply it is nested.
 * Objects themselves are not printed, only the values inside them.
 *
 * Implement:
 *
 * function printAllValues(obj) {
 *
 * }
 *
 * Requirements:
 *
 * 1. Print each primitive value on its own line (console.log).
 * 2. Go into nested objects at any depth.
 * 3. Values must be printed in the order they appear in the object.
 * 4. null is a value, not an object: print it (typeof null === "object").
 * 5. Do not mutate the input object.
 *
 * Follow-up (optional):
 *    - Instead of printing, return an array of all values.
 *    - Also handle arrays: print each item of an array (and go inside
 *      arrays of objects).
 *
 * Expected output:
 *
 * printAllValues(company);
 *
 * Adda Tech
 * 2015
 * Delhi
 * 110001
 * 28.61
 * 77.2
 * Rahul
 * true
 * null
 */

const company = {
  name: "Adda Tech",
  founded: 2015,
  address: {
    city: "Delhi",
    pincode: 110001,
    geo: {
      lat: 28.61,
      lng: 77.2,
    },
  },
  ceo: {
    name: "Rahul",
    isActive: true,
    deputy: null,
  },
};

const printValues = (obj)=>{
  const keys = Object.keys(obj);
  for(const key of keys){
    // console.log("ke" , key);
    
    if(obj[key]!==null && typeof obj[key] === 'object'){
      printValues(obj[key]);
    }else{
      console.log(obj[key]);
    }
  }
}

printValues(company);
