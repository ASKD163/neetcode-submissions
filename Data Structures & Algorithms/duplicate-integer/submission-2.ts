class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const dic = new Set(nums);
        return dic.size != nums.length
    }
}
