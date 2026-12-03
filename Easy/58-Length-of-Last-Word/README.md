# Leetcode 58: Length of Last Word

# Description
Given a string `s` consisting of words and spaces, *return the length of the last word in the string.*

A **word** is a maximal **substring** consisting of non-space characters only.

## Approach:
To solve this problem, I used a standard comparison with a **placeholder**
1. First, I set **the end** variable, which is used to loop from **the end.**
2. Then I check to see if the final **value** is **empty**; if so, I'll keep subtracting until I find the word.
3. And then create a variable for the initial check with the value from the **final value** mentioned earlier.
4. Then loop as long as the initial **value** is greater than `0` and is not an **empty** string.
5. Then **subtract** `t-1 `from the initial variable.

## Solutions Languange
- JavaScript
- TypeScript
- Python
- C++
- GO

## Complexity
- **Time Complexity**: `O(N)` — We iterate from `0` to `n` exactly once.
- **Space Complexity**: `O(1)` — We don't need a lot of variable storage.