class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        numdic = {}
        for num in nums:
            numdic[num] = numdic.get(num, 0) + 1
            if numdic[num] == 2:
                return True
        return False