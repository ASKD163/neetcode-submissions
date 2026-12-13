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
        
        let bucket : number[][] = Array.from({length: nums.length + 1}, ()=>[])
        for (const item of numDic) {
            bucket[item[1]].push(item[0])
        }

        let res : number[] = []
        for (let i = nums.length; i > 0; i--) {
            for (const n of bucket[i]) {
                res.push(n)
                if (res.length == k)
                    return res
            }
        } 

        return res
    }
}
