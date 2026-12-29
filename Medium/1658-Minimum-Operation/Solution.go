func minOperations(nums []int, x int) int {
	count := 0
	for i := 0; i < len(nums); i++ {
		count += nums[i]
	}
	selisih := count - x
	if selisih < 0 {
		return -1
	}
	best := -1
	i := 0
	s := i
	for j := 0; j < len(nums); j++ {
		s += nums[j]
		for s > selisih {
			s -= nums[i]
			i++
		}
		if s == selisih {
			best = max(best, j-i+1)
		}
	}
	if best < 0 {
		return -1
	} else {
		return len(nums) - best
	}
}