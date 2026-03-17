//--Task1--
// const prompt = require("prompt-sync")(); 
// const you = prompt("enter a sentense: ");

// let value =0;
// for(const y of you){
//     if(y ==' '){
//         value++;
//     }
// }
// value++;
// console.log("number of words: "+ value);

// let countt =0;
// for(let m of you){
//     if(m != ' '){
//         countt++;
//     }
// }
// console.log("number of letters: "+countt);

// const words = you.split(" ");
// const freq = {};              

// for (let word of words) {
//     if (freq[word]) {
//         freq[word]++;
//     } else {
//         freq[word] = 1;
//     }
// }

// let maxWord = "";
// let maxCount = 0;
// for (let word in freq) {
//     if (freq[word] > maxCount) {
//         maxCount = freq[word];
//         maxWord = word;
//     }
// }
// console.log("Most repeated word:", maxWord);


//--Task2--
// const arr= [42,56,77,88,69,77,42];
// console.log(arr);
// const numbers = new Set(arr);
// let value = 0;
// for(const num of numbers){
//     console.log(num);
//     value += num;
// }
// console.log(value);


//--Task3--
// let arr2 = [11,22,[33,44],55,66];
// let flatArray = arr2.flat();
// console.log(flatArray);