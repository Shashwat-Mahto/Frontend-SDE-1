/*
 * Q5. Flatten a Nested Object
 * Level: Intermediate | 20–25 minutes
 *
 * Problem statement:
 * You are given a nested object. Return a NEW single-level object where each
 * key is the full path to the value, joined by a separator.
 *
 * Implement:
 *
 * function flattenObject(obj, separator = ".") {
 *
 * }
 *
 * Requirements:
 *
 * 1. Nested keys are joined with the separator (default ".").
 *    { a: { b: 1 } } → { "a.b": 1 }
 * 2. Arrays use the index as the key.
 *    { tags: ["x", "y"] } → { "tags.0": "x", "tags.1": "y" }
 *    Arrays of objects are flattened further.
 * 3. Primitives and null are leaves (typeof null === "object", don't go inside it).
 * 4. An empty object {} or empty array [] is kept as-is at its path.
 * 5. Custom separator: flattenObject(obj, "_") → { "a_b": 1 }
 * 6. No global state: calling the function twice must not mix results.
 * 7. Do not mutate the input.
 *
 * Follow-up (optional):
 *    - Write unflattenObject(flat) that rebuilds the nested object.
 *      Bonus: "tags.0" should rebuild an array, not { "0": ... }.
 *
 * Expected output:
 *
 * flattenObject(order);
 *
 * {
 *   "orderId": "ORD-101",
 *   "customer.name": "Neha",
 *   "customer.contact.email": "neha@mail.com",
 *   "customer.contact.phone": null,
 *   "items.0.sku": "TSHIRT",
 *   "items.0.qty": 2,
 *   "items.1.sku": "CAP",
 *   "items.1.qty": 1,
 *   "items.1.tags.0": "summer",
 *   "items.1.tags.1": "sale",
 *   "payment.paid": true,
 *   "payment.meta": {},
 *   "coupons": []
 * }
 *
 * flattenObject({ x: { y: { z: 0 } } }, "_");   // { "x_y_z": 0 }
 * flattenObject({});                            // {}
 */

const order = {
  orderId: "ORD-101",
  customer: {
    name: "Neha",
    contact: {
      email: "neha@mail.com",
      phone: null,
    },
  },
  items: [
    { sku: "TSHIRT", qty: 2 , tags: ["winter", "profit"] },
    { sku: "CAP", qty: 1, tags: ["summer", "sale"] },
  ],
  payment: {
    paid: true,
    meta: {},
  },
  coupons: [],
};


const flattenNestedObject = (obj , seperator = ".")=>{
  const result = {}

  const flat = (obj , separator , prefix)=>{
    const keys = Object.keys(obj);
    for(const key of keys){

      const newKey = prefix === ""  ? key : `${prefix}${separator}${key}` 
      if(obj[key]!==null && typeof obj[key] === 'object' && Object.keys(obj[key]).length === 0){
        result[newKey] = obj[key];
      }
      else if(obj[key]!== null && typeof obj[key] === 'object'){
        flat(obj[key] , separator , newKey);
      }else{
        result[newKey] = obj[key];
      }
    }
  }


  flat(obj , seperator , "");

  return result

}

console.log("testflat" , flattenNestedObject(order , "_"));

