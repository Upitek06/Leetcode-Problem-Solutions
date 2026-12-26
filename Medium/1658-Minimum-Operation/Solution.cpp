class Solution {
public:
    int minOperations(vector<int>& nums, int x) {
        int jumlah = 0;
        for (int i = 0; i < nums.size(); i++) {
            jumlah += nums[i];
        }
        int selisih = jumlah - x;
        if (selisih < 0) return -1;
        int best = -1;

        int i, s;
        s = i = 0;

        for (int j = 0; j < nums.size(); j++){
            s += nums[j];
            while(s > selisih){
                s -= nums[i];
                i++;
            }
            if (s == selisih){
                best = max(best, j - i + 1);
            }
        }
        if (best < 0){
            return -1;
        }
        return nums.size() - best;
    }
};