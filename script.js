//problem solving
//1.When the user inputs a number

// const input = parseInt(prompt("Enter the number"))

// //2.Loop from 1 to the entered number
// for(let i=1; i<=input; i++){
//     //console.log(i);


// //If the current number is divisible by 3 then print "Fizz"
// //If the current number is divisible by 5 then print "Buzz"
// //If the current number is divisible by 3 and 5 then print "FizzBuzz"
// //Otherwise print the current number

// if(i%3 === 0 && i%5 === 0){
//     console.log("FizzBuzz");
// }
// else if(i%3 === 0){
//     console.log("Fizz")
// }
// else if(i%5 === 0){
//     console.log("Buzz")
// }
// else{
//     console.log(i);
// }
// }

function sumOfTripledEvens(array) {
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    // Step 1: If the element is an even number
    if (array[i] % 2 === 0) {
      // Step 2: Multiply this number by three
      const tripleEvenNumber = array[i] * 3;

      // Step 3: Add the new number to the total
      sum += tripleEvenNumber;
    }
  }
  return sum;
}
let x = console.log(sumOfTripledEvens([23,34,56,78,12,23,43]));

//Map = Transforms each element of an array.

function addOne(num) {
  return num + 2;
}
let x1 = [1,3,5,7,9];
let y = x1.map(addOne);
console.log(y);

let maparr = x1.map((num)=> num +1);
console.log(maparr);

//filter = Keeps only elements that pass a condition.

function isEven(num){
    return num%2===0
}
function isOdd(num){
    return num%2 !== 0
}
let arr = [4, 5, 6, 7, 8, 12, 34, 56];
let evenArr = arr.filter(isEven);
console.log(evenArr);

let oddArr = arr.filter(isOdd);
console.log(oddArr);

//reduce - Combines all array elements into a single value (like summing up).

//total
let arr2=[2,3,4,5,6];
let reduceArr = arr2.reduce((total, sum)=> total + sum , 0 );
console.log(reduceArr);


//multiply
let multiply = arr2.reduce((total, mul)=> total*mul, 1);
console.log(multiply);

//combine string
let str=["hello", "nasrin","!"," ","how", "are", "you", "?"];
let sentence = str.reduce((acc, word)=>acc+" "+word);
console.log(sentence);

//flatten an array
let  array=[[1, 2], [3, 4], [5]];
let flattenArr = array.reduce((acc, current)=> acc.concat(current), [])
console.log(flattenArr);

//count
let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
let countFruit = fruits.reduce((acc, count)=>{
    acc[count] = (acc[count] || 0 ) + 1;
    return acc;
},{})
console.log(countFruit);