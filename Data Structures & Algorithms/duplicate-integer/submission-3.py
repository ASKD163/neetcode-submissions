class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        numdic = set(nums)
        return len(numdic) != len(nums)