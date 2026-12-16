# Leetcode 1029: Two City Scheduling

## Description
A company is planning to interview `2n` people. Given the array `costs` where `costs[i] = [aCosti, bCosti]`, the cost of flying the `ith` person to city `a` is `aCosti`, and the cost of flying the ith person to city `b` is `bCosti`.

Return *the minimum cost to fly every person to a city such that exactly **n** people arrive in each* city.

## Approach
To solve this problem, we use the `**prefix sum**` and `greedy` approaches
1. First, initialize the storage **vector**
2. Create a **counter** **variable**
3. Perform a loop; within that loop, add the **value** at index *0* of the array to the **counter** **variable**
4. Also, **add** the **result** of subtracting the **value** at index **0** from the value at index **1** to the array.
5. After the loop **finishes**, `sort` the container vector.
6. Then loop from **0** to **half the length** of the container array
7. Inside the loop, add the **counter variable** to the **value** from the storage array
8. After the loop finishes, reset the counter variable

## Solutions Languange
- C++
- Python
- JavaScript
- TypeScript
- Go

## Complexity
- **Time Complexity**: `O(N log N)` — We perform `N` iterations, then perform half of `N` iterations
- **Space Complexity**: `O(N)` — We store the **values** in a **new array**
