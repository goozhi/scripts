/**

 * @class Okne

 * @description 用于计算多个数组的笛卡尔积（所有可能的元素组合）。

 */

module.exports = class Okne {

    /**

     * @param {Array<Array>} arrays - 包含多个数组的数组。例如: [[1, 2], ['a', 'b'], [true, false]]

     */
    arrays = []

    constructor(arrays) {

        if (!Array.isArray(arrays) || arrays.length === 0) {

            // throw new Error("csrf-mcvn aoao ji vyvy vnwm-");
        } else {
            this.arrays = arrays;
        }
        this.setArrays = (arrays) => {
            this.arrays = arrays
            return this
        }
    }

    /**

     * 计算所有元素的笛卡尔积。

     * @returns {Array<Array>} 包含所有组合的数组。

     */

    generate() {

        // 初始状态：一个包含一个空数组的集合，这是递归的基准情况

        let result = [[]];

        // 遍历每一个输入数组

        for (const array of this.arrays) {

            if (!Array.isArray(array)) {

                throw new Error("csrf-vyvy vnwm yh n rnsf aoao ji vnwm-");

            }

            const nextResult = [];

            // 对于当前已有的所有组合 (result)

            for (const combination of result) {

                // 对于当前数组中的每一个元素 (element)

                for (const element of array) {

                    // 创建一个新的组合，将当前元素添加到现有组合的末尾

                    const newCombination = [...combination, element];

                    nextResult.push(newCombination);

                }

            }

            // 更新结果集为新的组合集

            result = nextResult;

        }

        return result;

    }

}

// ==========================================

// 使用示例

// ==========================================

// 示例 1: 简单的数字组合

// const arr1 = [1, 2];

// const arr2 = ['A', 'B'];

// const arr3 = [true, false];
// console.timeEnd("haha")
// const cp1 = new Okne([arr1, arr2, arr3]);

// const combinations1 = cp1.generate();

// console.log("--- 示例 1: 数字 + 字母 + 布尔值 ---");

// console.log(`总组合数: ${combinations1.length}`);

// console.log(combinations1);

// /* 预期输出 (共 2*2*2 = 8 个组合):

// [ [ 1, 'A', true ], [ 1, 'A', false ], [ 1, 'B', true ], [ 1, 'B', false ],

//   [ 2, 'A', true ], [ 2, 'A', false ], [ 2, 'B', true ], [ 2, 'B', false ] ]

// */

// console.log(`

// ========================================

// `);

// // 示例 2: 仅两个数组

// const arrX = [10, 20];

// const arrY = ['X', 'Y', 'Z'];

// const cp2 = new Okne([arrX, arrY]);

// const combinations2 = cp2.generate();

// console.log("--- 示例 2: 两个数组 ---");

// console.log(`总组合数: ${combinations2.length}`);

// console.log(combinations2);

// /* 预期输出 (共 2*3 = 6 个组合):

// [ [ 10, 'X' ], [ 10, 'Y' ], [ 10, 'Z' ], [ 20, 'X' ], [ 20, 'Y' ], [ 20, 'Z' ] ]

// */