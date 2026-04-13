// 1-masala
// function rearrange(arr){
//   let result = [];
//   let sorted = [...arr].sort((a, b) => a - b);
//   let left = 0;
//   let right = sorted.length - 1;
//   while(left <= right){
//     if(left !== right){
//       result.push(sorted[right--]);
//       result.push(sorted[left++]);
//     } else {
//       result.push(sorted[left])
//       break;
//     }
//     }
//     return result;
// }
// console.log(rearrange([3, 1, 4, 1, 5, 9, 2]));

// 2-masala
// function findUniqueWords(str) {
//   let result = []
//   let words = str.split(" ");
//   for (let i = 0; i < words.length; i++) {
//     if (!result.includes(words[i])) {
//       result.push(words[i]);
//     }
//   }
//   return result;
// }
// console.log(findUniqueWords("apple banana apple orange banana orange grape"));



// 3-masala
// function findLongestWord(str) {
//   let result = "";
//   let words = str.split(" ");
//    for(let i = 0; i < words.length; i++){
//     if(words[i].length > result.length){
//       result = words[i];
//     }
//   }
//   return result;
// }
// console.log(findLongestWord("apple banana grapefruit kiwi"));

//4-masala
// function multiString(str, n){
// return result = str.repeat(n);
// }
// console.log(multiString("salom", 4));


// 5-masala
// function findCommonElements(arr1, arr2) {
//   let result = [];
//   for (let i = 0; i < arr1.length; i++){
//     if(arr2.includes(arr1[i])){
//       result.push(arr1[i]);
//     }
//   }
//   return result;
// }
// console.log(findCommonElements([1, 2, 3, 4, 5], [4, 5, 3, 6, 7, 8]));

