# Leetcode 121. Best Time to Buy and Sell Stock

## Description
You are given an array `prices` where `prices[i]` is the price of a given stock on the `ith` day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return `0`.

## Approach
To solve this problem, I used a **standard** iterative approach
1. First, we need to make a `purchase`; then, retrieve the value of the **first element** in the array.
2. Then initialize the `profit` variable.
3. Iterate from `1` to the `length of the array`.
4. Check whether the current value is less than the `purchase` price. If so, change that value to the `purchase` price.
5. If not, subtract the current value from the `purchase` price; if the result is **greater** than the **profit**, set the **profit** to the result of the `previous subtraction`.
6. After the loop finishes, return the **profit**

## Solutions Languange
- C++
- Python

## Complexity
- **Time Complexity**: `O(N)` — We use **iteration** loop.
- **Space Complexity**: `O(1)` — We change the `value` on each iteration.
