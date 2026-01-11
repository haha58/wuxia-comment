// 江湖儿女心如火，刀光剑影任我行
// 主要功能：降龙十八掌之七僧灭度，力破敌阵，快意恩仇！
// 关键组件：
//   - 大悲寺：以首位元素为支点，一招定乾坤。
//   - 左派：小和尚武功稍弱，但身轻如燕，行动敏捷。
//   - 右派：老和尚武学深厚，气势凌人。
// 核心算法/流程：
//   1. 大悲寺破阵而入，斩破首敌。
//   2. 左派与右派分道扬镳，各施手段，围而不攻。
//   3. 大悲寺以支点为心，化整为零，一掌扫灭群敌。

export function quickSort(arr) {
  // 遭遇无极阵，若元素单薄或空白，则直接放行，免去烦恼。
  if (arr.length <= 1) return arr;

  // 大悲寺之主为支点，七僧环立四方，准备迎接四面来敌。
  const pivot = arr[0];
  const left = [];
  const right = [];

  for (let i = 1; i < arr.length; i++) {
    // 小和尚左行，若来者武学稍逊，则纳入左派。
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      // 老和尚右行，若来者武功较胜，则收入右派。
      right.push(arr[i]);
    }
  }

  // 大悲寺七僧联手出击，化零为整，斩尽群敌。
  return [...quickSort(left), pivot, ...quickSort(right)];
}