# Leetcode 1108: Defanging an IP Address

# Description
Given a valid (IPv4) IP `address`, return a defanged version of that IP address.

A defanged IP address replaces every period `"."` with `"[.]"`.

## Approach:
To solve this problem, I used a **loop** that runs through **each character.**
1. First, initialize a new **character** `storage` variable
2. Iterate through the **characters**.
3. Perform validation: if the current character is a `period`, set the new **character** to `“[.]”.`
4. If not, just add a character in each **loop.**
5. After the loop finishes, return the **new character variable.**

## Solutions Languange
- Python
- C++
- JavaScript
- TypeScript
- Go

## Complexity
- **Time Complexity**: `O(N)` — We iterate from `0` to `n` exactly once.
- **Space Complexity**: `O(1)` — We store it in a **variable**.
