/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minOperations = function(nums, x) {
    let count = 0;
    for (let i = 0; i < nums.length; i++){
        count += nums[i];
    }
    let selisih = count - x;
    if (selisih < 0) return -1;
    let best = -1;
    let i = 0;
    let s = i;
    for (let j = 0; j < nums.length; j++){
        s += nums[j];
        while (s > selisih) {
            s -= nums[i];
            i++;
        }
        if (s == selisih){
            best = Math.max(best, j - i + 1);
        }
    }
    if (best < 0) return -1;
    else {
        return nums.length - best;
    }
};