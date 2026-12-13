class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        numdic = {}
        for num in nums:
            numdic[num] = numdic.get(num, 0) + 1
        
        sortedByKey = dict(sorted(numdic.items(), key = lambda item: item[1], reverse = True))
        
        res = []
        i = 0
        for item in sortedByKey:
            res.append(item)
            i += 1
            if (i >= k):
                break
        return res
        