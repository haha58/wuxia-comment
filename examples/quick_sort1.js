/*
 * 在这趟武林江湖中，独孤求败的大名如雷贯耳。这位大侠以其快速无比的招式而著称，他的排序武功更是在群雄中鹤立鸡群。
 *
 * quickSort(arr)
 * @param {Array} arr - 一排待排序的阵法（元素组成的数组）
 */
export function quickSort(arr) {

    // 若此阵法只有一个或无元素，无需排序直接返回原样即可。
    if (arr.length <= 1) return arr;

    /*
     * 大侠独孤求败选取了这一招中的第一个阵眼作为分界，左右两厢准备展开对战。
     */
    const pivot = arr[0];

    // 用以存放比阵眼元素小的胜者（left）和大些的败者（right），以便继续比试。
    const left = [];
    const right = [];

    // 遍历除开第一个元素外的所有人马，逐一交锋分出胜败。
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < pivot) { // 若此人快过阵眼，则加入左方阵营（left）
            left.push(arr[i]);
        } else {             // 若此人不快过阵眼，则加入右方阵营（right），准备继续挑战。
            right.push(arr[i]);
        }
    }

    /*
     * 胜败既分，归队列排序之首，由左至右进行排列，最终再以胜者为首，按阵法次序回归大侠身边。
     */
    return [...quickSort(left), pivot, ...quickSort(right)];
}