/* eslint-disable */
// 给出由小写字母组成的字符串 S ，重复项删除操作 会选择两个相邻且相同的字母，并删除它们。

// 在 S 上反复执行重复项删除操作，直到无法继续删除。

// 在完成所有重复项删除操作后返回最终的字符串。答案保证唯一

// 删除字符串中所有相邻重复项
function removeDuplicate(str) {
  const stack = []
  for (const char of str) {
    const prev = stack.pop()
    if (prev !== char) {
      stack.push(prev)
      stack.push(char)
    }
  }
  return stack.join('')
}
