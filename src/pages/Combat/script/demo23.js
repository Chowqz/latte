// 将数字每千分位用逗号隔开

// 直接使用原生方法
const num = -12345678.09
console.log(num.toLocaleString('en-US'))

function formatThousand(num) {
  const [integerPart, decimalPart] = String(num).split('.')
  const isNegative = integerPart.startsWith('-')
  const digit = isNegative ? integerPart.slice(1) : integerPart

  const group = []
  for (let end = digit.length; end > 0; end = end - 3) {
    if (end - 3 >= 0) {
      group.unshift(digit.slice(end - 3, end))
    } else {
      group.unshift(digit.slice(0, end))
    }
  }
  const result = group.join(',')

  return `${isNegative ? '-' : ''}${result}${
    decimalPart ? '.' + decimalPart : ''
  }`
}

console.log(formatThousand(-9876543.88))
console.log(formatThousand(+987654))
