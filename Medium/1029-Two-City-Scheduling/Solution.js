/**
 * @param {number[][]} costs
 * @return {number}
 */
var twoCitySchedCost = function(costs) {
    let temp = [];
    let count = 0;
    for (let i = 0; i < costs.length; i++){
        count += costs[i][0];
        temp.push(costs[i][1] - costs[i][0]);
    }
    temp.sort((a, b) => a - b);
    for (let i = 0; i < Math.floor(costs.length/2); i++){
        count += temp[i];
    }
    return count;
};