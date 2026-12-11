/*
 * Q4. Flatten a Nested Array
 * Level: Easy → Intermediate | 15–20 minutes
 *
 * Problem statement:
 * You are given an array that can contain other arrays, nested to any depth.
 * Return a NEW single-level array with all the values in their original order.
 *
 * Implement (without using Array.prototype.flat):
 *
 * function flattenArray(arr, depth = Infinity) {
 *
 * }
 *
 * Requirements:
 *
 * 1. Return a new array, do NOT mutate the input.
 * 2. Keep the original left-to-right order of values.
 * 3. Non-array values (numbers, strings, booleans, null, objects) are kept as-is.
 *    - Objects inside the array are NOT flattened, only arrays are.
 * 4. An empty nested array disappears when it gets flattened: [1, [], 2] → [1, 2]
 *    (if depth runs out before reaching it, it stays as [])
 * 5. depth (optional):
 *    - Flatten only up to `depth` levels.
 *    - depth = 1 → [1, [2, [3]]] → [1, 2, [3]]
 *    - depth = 0 → returns a shallow copy, nothing flattened.
 *    - Default is Infinity (flatten completely).
 *
 * Follow-up (optional):
 *    - Solve it iteratively, using a stack instead of recursion.
 *    - Write it as a polyfill: Array.prototype.myFlat(depth = 1)
 *      (note: the real .flat() defaults to depth 1, not Infinity).
 *
 * Expected output:
 *
 * flattenArray(nested);
 * // [1, 2, 3, 4, 5, 6, 7, "a", null, { id: 1 }, 8]
 *
 * flattenArray(nested, 1);
 * // [1, 2, 3, [4, [5, 6]], 7, "a", [], null, { id: 1 }, [[8]]]
 *
 * flattenArray(nested, 2);
 * // [1, 2, 3, 4, [5, 6], 7, "a", null, { id: 1 }, [8]]
 *
 * flattenArray([]);           // []
 * flattenArray([[], [[]]]);   // []
 */

const nested = [1, [2, 3, [4, [5, 6]]], 7, ["a", [], null], { id: 1 }, [[[8]]]];


const flatten = (arr , depth=Infinity)=>{

    const result = [];
    for(let i = 0 ; i<arr.length ; i++){
        if(!(i in arr)) continue; // skip holes in sparse arrays, like native .flat()

        if(Array.isArray(arr[i]) && depth!==0){
            result.push(...flatten(arr[i] , depth-1));
        }else{
            result.push(arr[i]);
        }
    }

    return result;
}

console.log("q4" , flatten(nested));

