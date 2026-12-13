class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let numMap = new Map()

        for (let i = 0; i < nums.length; i++) {
            const find = target - nums[i]
            if (numMap.get(find) != undefined)
                return [numMap.get(find), i]
            numMap.set(nums[i], i)
        }
        
        return []
    }
}
