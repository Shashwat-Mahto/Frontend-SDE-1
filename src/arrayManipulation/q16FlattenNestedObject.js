/*
 * Q16. Flatten Nested Object
 * Level: SDE-1 | Easy → Intermediate | 20–25 minutes
 *
 * Problem statement:
 * You are given a deeply nested object (for example, a user profile from an API).
 * Convert it into a single-level object where each key is the full "path"
 * to the value, joined by a separator.
 *
 * Implement:
 *
 * function flattenObject(obj, separator = ".") {
 *
 * }
 *
 * Requirements:
 *
 * 1. Basic flattening
 *    - Nested object keys are joined with the separator (default ".").
 *    - Example: { a: { b: 1 } } → { "a.b": 1 }
 *
 * 2. Arrays
 *    - Array items use their index as the key.
 *    - Example: { tags: ["x", "y"] } → { "tags.0": "x", "tags.1": "y" }
 *    - Arrays of objects are flattened further.
 *      Example: { list: [{ id: 1 }] } → { "list.0.id": 1 }
 *
 * 3. Primitive values
 *    - Strings, numbers, booleans, null and undefined are kept as-is (they are leaves).
 *    - Note: typeof null === "object" — null must NOT be treated as a nested object.
 *
 * 4. Empty values
 *    - An empty object {} or empty array [] is kept as-is at its path.
 *    - Example: { meta: {} } → { "meta": {} }
 *
 * 5. Custom separator
 *    - flattenObject(obj, "_") → { "a_b": 1 }
 *
 * 6. Do not mutate the input object.
 *
 * Follow-up (discuss, optional to implement):
 *    - Write unflattenObject(flatObj) that reverses the operation.
 *    - How would you handle circular references?
 *
 * Expected output:
 *
 * flattenObject(user);
 *
 * {
 *   "id": 1,
 *   "name": "Aman",
 *   "isActive": true,
 *   "address.city": "Delhi",
 *   "address.pincode": 110001,
 *   "address.geo.lat": 28.61,
 *   "address.geo.lng": 77.2,
 *   "skills.0": "react",
 *   "skills.1": "node",
 *   "projects.0.title": "Dashboard",
 *   "projects.0.tech.0": "react",
 *   "projects.0.tech.1": "redux",
 *   "projects.1.title": "API",
 *   "projects.1.tech.0": "express",
 *   "manager": null,
 *   "meta": {},
 *   "previousRoles": []
 * }
 *
 * flattenObject({ a: { b: { c: 1 } } }, "_");
 * → { "a_b_c": 1 }
 */

/*
 * Expected output for the user object below:
 *
 * flattenObject(user);
 *
 * {
 *   "id": 1,
 *   "name": "Aman",
 *   "isActive": true,
 *   "address.city": "Delhi",
 *   "address.pincode": 110001,
 *   "address.geo.lat": 28.61,
 *   "address.geo.lng": 77.2
 * }
 */

const user = {
  id: 1,
  name: "Aman",
  isActive: true,
  address: {
    city: "Delhi",
    pincode: 110001,
    geo: {
      lat: 28.61,
      lng: 77.2,
    },
  },
};


// const helper  = (obj , result , oldKey)=>{

//   const newKey = 
// }


 let result = {}
const flattenObj = (obj , key='')=>{ 
  for(let item in obj){
    const newKey = key === "" ? item : `${key}.${item}`;
    if(obj[item]!== null &&  !Array.isArray(obj[item]) &&  typeof obj[item] === 'object'){
      // do something
      flattenObj(obj[item] , newKey)
    }
    else{
      result[newKey] = obj[item];
    }
  }

  return result;
}

let answer = flattenObj(user);
console.log("q16" , answer);




// ---------------------------------------------------------------------------
// Full solution: covers all requirements (arrays, null, empty {} / [], custom
// separator, no global state, input not mutated).
// ---------------------------------------------------------------------------

const flattenObject = (obj, separator = ".") => {
  const result = {}; // local, so every call starts fresh

  const helper = (value, prefix) => {
    const isObjectLike = value !== null && typeof value === "object"; // arrays included

    // Leaf: primitive / null / undefined → store at current path
    if (!isObjectLike) {
      result[prefix] = value;
      return;
    }

    const keys = Object.keys(value); // for arrays → ["0", "1", ...]

    // Empty {} or [] → keep as-is (skip at root, there is no path yet)
    if (keys.length === 0) {
      if (prefix) result[prefix] = value;
      return;
    }

    keys.forEach((key) => {
      const newKey = prefix ? `${prefix}${separator}${key}` : key;
      helper(value[key], newKey);
    });
  };

  helper(obj, "");
  return result;
};

const fullUser = {
  ...user,
  skills: ["react", "node"],
  projects: [
    { title: "Dashboard", tech: ["react", "redux"] },
    { title: "API", tech: ["express"] },
  ],
  manager: null,
  meta: {},
  previousRoles: [],
};

console.log("q16 full", flattenObject(fullUser));
console.log("q16 separator", flattenObject({ a: { b: { c: 1 } } }, "_"));
