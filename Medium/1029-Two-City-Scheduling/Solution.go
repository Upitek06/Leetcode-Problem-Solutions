func twoCitySchedCost(costs [][]int) int {
	temp := []int{}
	count := 0
	for i := 0; i < len(costs); i++ {
		count += costs[i][0]
		temp = append(temp, costs[i][1]-costs[i][0])
	}
	slices.Sort(temp)
	for i := 0; i < len(costs)/2; i++ {
		count += temp[i]
	}
	return count
}