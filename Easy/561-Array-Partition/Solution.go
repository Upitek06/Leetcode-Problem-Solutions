func arrayPairSum(nums []int) int {
	count := 0
	slices.Sort(nums)
	for i := 0; i < len(nums); i += 2 {
		count += min(nums[i], nums[i+1])
	}
	return count
}