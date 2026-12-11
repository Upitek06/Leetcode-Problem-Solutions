class Solution(object):
    def twoCitySchedCost(self, costs):
        """
        :type costs: List[List[int]]
        :rtype: int
        """
        temp = []
        count = 0
        for i in range(len(costs)):
            count += costs[i][0]
            temp.append(costs[i][1] - costs[i][0])

        temp.sort()
        for i in range(0, len(costs)//2):
            count += temp[i]
        return count