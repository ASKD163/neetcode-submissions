class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let dic = new Map();
        for (const num of nums) {
            dic[num] = (dic[num] ?? 0) + 1
            if (dic[num] === 2) {
                return true
            }
        }
        return false
    }
}
