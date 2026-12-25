class Solution(object):
    def minOperations(self, nums, x):
        """
        :type nums: List[int]
        :type x: int
        :rtype: int
        """
        total = sum(nums) - x
        if total < 0: return -1
        best = -1

        s = i = 0

        for j, num in enumerate(nums):
            s += num
            while s > total:
                s -= nums[i]
                i += 1
            if s == total:
                best = max(best, j - i + 1)
        return -1 if best < 0 else len(nums) - best