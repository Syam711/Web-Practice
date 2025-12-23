let arr = [1, 2, 3, 4, 5]
console.log(arr.length)
console.log(arr.at(2), arr[2])
arr.push(6)
console.log("push 6", arr)
arr.pop()
console.log("pop ele", arr)
arr.unshift(0)
console.log("add at index 0", arr)
arr.shift()
console.log("pop left", arr)
console.log("includes 5", arr.includes(5))
let mat = [[1, 2, 3], [4, 5, 6]]
console.log("Original mat", mat)
console.log("flat mat", mat.flat())
let combination = arr.concat(...mat)
console.log("combination of mat and arr", mat.concat(arr))
console.log("combination of arr and mat", combination)
let dummy = [...arr]
let zero_arr = arr.fill(0)
arr = [...dummy]
console.log("Zero array", zero_arr)
console.log("first 3 elements 0 for dummy", arr.fill(0, 0, 3))
arr = [...dummy]

// other methods
// .slice()
// .splice()
// .filter()
// .map()
// .sort()
// .reverse()
// .reduce()
// .join()
// .indexOf()
// .lastIndexOf()
// .find()
// .findIndex()
// .findLast()
// .findLastIndex()
// .some()
// .every()

