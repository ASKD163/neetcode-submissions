class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let out: string = ""
        for (const s of strs) {
            out += s.length + '#' + s
        }
        return out
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let res: string[] = []
        // return [str]
        let i = 0
        while (i < str.length) {
            let j = str.indexOf('#', i)
            let length = Number(str.substring(i, j))
            res.push(str.substring(j + 1, j + 1 + length))
            i = j + 1 + length
        }
        return res
    }
}
