// 买卖股票的最佳时机
// https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/description/

// 暴力法（嵌套循环）
function maxProfit(arr) {
  let maxprofit = 0
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      maxprofit = Math.max(maxprofit, arr[j] - arr[i])
    }
  }
  return maxprofit
}

// 贪心
function getMaxProfit(arr) {
  let maxprofit = 0
  let minPrice = arr[0]
  for (let i = 0; i < arr.length; i++) {
    minPrice = Math.min(minPrice, arr[i])
    maxprofit = Math.max(maxprofit, arr[i] - minPrice)
  }
  return maxprofit
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]))
console.log(getMaxProfit([7, 1, 5, 3, 6, 4]))

console.log(maxProfit([7, 6, 4, 3, 1]))
console.log(getMaxProfit([7, 6, 4, 3, 1]))
