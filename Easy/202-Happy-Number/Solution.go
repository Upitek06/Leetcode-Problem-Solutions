func isHappy(n int) bool {
	if n == 1 || n == 7 {
		return true
	} else if n < 10 {
		return false
	} else {
		happy := 0
		for n > 0 {
			temp := n % 10
			happy += temp * temp
			n = n / 10
		}
		return isHappy(happy)
	}
}