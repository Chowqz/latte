/* eslint-disable */
// 大子数组和(连续子数组的最大和)

// nums为number数组
function maxSubArray(nums) {
  const len = nums.length
  if (len === 0) {
    return len
  }
  const dp = []
  dp[0] = nums[0]
  let maxSum = dp[0]
  for (let i = 1; i < len; i++) {
    dp[i] = Math.max(nums[i], nums[i] + dp[i - 1])
    maxSum = Math.max(dp[i], maxSum)
  }
  return maxSum
}
