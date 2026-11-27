/*
 * Q15. E-commerce Order Analytics
 * Level: SDE-1 | Intermediate | 40–45 minutes
 *
 * Problem statement:
 * You are given an array of e-commerce orders.
 *
 * const orders = [
 *   { orderId: 101, userId: 1, amount: 1200, status: "delivered", items: ["shoes", "watch"] },
 *   { orderId: 102, userId: 2, amount: 800,  status: "pending",   items: ["watch"] },
 *   { orderId: 103, userId: 1, amount: 500,  status: "delivered", items: ["shirt", "shoes"] },
 *   { orderId: 104, userId: 3, amount: 2000, status: "cancelled", items: ["laptop"] },
 *   { orderId: 105, userId: 2, amount: 1500, status: "delivered", items: ["shoes", "laptop"] },
 *   { orderId: 106, userId: 1, amount: 700,  status: "pending",   items: ["watch", "shirt"] },
 *   { orderId: 107, userId: 3, amount: 300,  status: "delivered", items: ["shirt"] }
 * ];
 *
 * Implement:
 *
 * function analyzeOrders(orders, options = {}) {
 *
 * }
 *
 * Requirements:
 *
 * 1. Status filter
 *    - status: Return orders matching the specified status.
 *    - If omitted, include all statuses.
 *
 * 2. Minimum amount filter
 *    - minAmount: Return orders whose amount is greater than or equal to the specified amount.
 *
 * 3. Product filter
 *    - products: Return orders containing at least one of the specified products.
 *    - If multiple products are provided, only one needs to match.
 *
 * 4. Group by user
 *    If groupByUser is true:
 *    - Combine orders belonging to the same user.
 *    - Calculate total spending.
 *    - Calculate total number of orders.
 *    - Combine all purchased products without duplicates.
 *    - Sort products alphabetically.
 *    - Maintain users in the order of their last occurrence in the original input.
 *
 * 5. Minimum spending filter
 *    If minSpending is provided:
 *    - Return only users whose total spending is greater than or equal to that amount.
 *    - This option is applicable only when groupByUser is true.
 *
 * 6. Sorting
 *    If sortByAmount is true:
 *    - Sort the final output by amount/total spending in descending order.
 *    - If amounts are equal, preserve their existing relative order.
 *
 * Expected output example:
 *
 * analyzeOrders(orders, { groupByUser: true });
 *
 * Expected (users follow their last occurrence: user 2, user 1, user 3):
 * [
 *   { userId: 2, totalSpending: 2300, totalOrders: 2, products: ["laptop", "shoes", "watch"] },
 *   { userId: 1, totalSpending: 2400, totalOrders: 3, products: ["shirt", "shoes", "watch"] },
 *   { userId: 3, totalSpending: 2300, totalOrders: 2, products: ["laptop", "shirt"] }
 * ]
 */

const orders = [
  {
    orderId: 101,
    userId: 1,
    amount: 1200,
    status: "delivered",
    items: ["shoes", "watch"],
  },
  {
    orderId: 102,
    userId: 2,
    amount: 800,
    status: "pending",
    items: ["watch"],
  },
  {
    orderId: 103,
    userId: 1,
    amount: 500,
    status: "delivered",
    items: ["shirt", "shoes"],
  },
  {
    orderId: 104,
    userId: 3,
    amount: 2000,
    status: "cancelled",
    items: ["laptop"],
  },
  {
    orderId: 105,
    userId: 2,
    amount: 1500,
    status: "delivered",
    items: ["shoes", "laptop"],
  },
  {
    orderId: 106,
    userId: 1,
    amount: 700,
    status: "pending",
    items: ["watch", "shirt"],
  },
  {
    orderId: 107,
    userId: 3,
    amount: 300,
    status: "delivered",
    items: ["shirt"],
  },
];
