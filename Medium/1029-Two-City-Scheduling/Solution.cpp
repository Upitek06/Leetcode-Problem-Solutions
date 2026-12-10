class Solution {
public:
    int twoCitySchedCost(vector<vector<int>>& costs) {
        vector<int>temp;
        int count = 0;
        for (int i = 0; i < costs.size(); i++){
            count += costs[i][0];
            temp.push_back(costs[i][1] - costs[i][0]);
        }

        sort(temp.begin(), temp.end());

        for (int i = 0; i < temp.size()/2; i++){
            count += temp[i];
        }
        return count;
    }
};