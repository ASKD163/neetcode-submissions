class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        let numDic = new Map();
        for (let num of nums) {
            numDic.set(num, (numDic.get(num) ?? 0) + 1)
        }
        const sortedDic = [...numDic].sort((a, b) => b[1] - a[1])
        let res :number[] = []
        for (let i= 0; i < k; i++) {
            res.push(sortedDic[i][0])
        }
        return res
    }
}
