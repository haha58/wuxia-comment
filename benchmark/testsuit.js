/**
 * 所有待测试模型 https://302.ai/pricing/
 * name: 模型名称
 * from: 模型来源，"api" 表示通过 API 调用，"local" 表示本地模型
 * inputCost: 每百万输入token的成本
 * outputCost: 每百万输出token的成本
 */
export const testModels = [
  // { name: "o1-mini", from: "api", inputCost: 10.5, outputCost: 42 },
  { name: "gpt-5.2", from: "api", inputCost: 12.25, outputCost: 98 },
  {
    name: "claude-sonnet-4-20250514",
    from: "api",
    inputCost: 21,
    outputCost: 105,
  },
  { name: "qwen-max", from: "api", inputCost: 2.401, outputCost: 9.604 },
  {
    name: "qwen-max-latest",
    from: "api",
    inputCost: 2.401,
    outputCost: 9.604,
  },
  { name: "qwen2.5:7b", from: "local", inputCost: 0, outputCost: 0 },
];

// 测试用例
export const testCase = {
  name: "Quick Sort",
  code: `
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  
  const pivot = arr[0];
  const left = [];
  const right = [];
  
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }
  
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
};
