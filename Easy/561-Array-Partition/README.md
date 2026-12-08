# Leetcode 561: Array Partition

# Description
Given an integer array `nums` of `2n` integers, group these integers into `n` pairs `(a1, b1), (a2, b2), ..., (an, bn)` such that the sum of `min(ai, bi)` for all `i` is maximized. Return the maximized sum.

## Approach:
I solved this problem using a `greedy` approach
1. First, we need a variable to **calculate** the **total** of the `smallest values`.
2. Next, we **sort** the random array.
3. Perform a loop; within the loop, search for the `minimum value` between the current **value** and the next **value**.
4. Add the `smallest value` to the previous **total**.
5. return the **total value**

## Solutions Languange
- C++
- Python
- JavaScript
- TypeScript

## Complexity
- **Time Complexity**: `O(N)` — We perform `N` iterations, as specified.
- **Space Complexity**: `O(1)` — We don't store as many variables as `N`.
