/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let end = s.length - 1;
    while (s[end] === " ") end--;
    let begin = end;
    while (begin >= 0 && s[begin] !== " ") begin--;

    return end - begin;
};