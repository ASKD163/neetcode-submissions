class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        preNum = {}
        for i, n in enumerate(nums):
            find = target - n
            if (find in preNum):
                return [preNum.get(find), i]
            preNum[n] = i
        return []