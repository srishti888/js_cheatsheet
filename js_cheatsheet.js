//. JavaScript mein agar aap undefined variable use karoge toh `ReferenceError` aayega
//common sense:
let y = 20;
const pi = 3.14;  //both r variables but value of y can be changed.
var w = y + pi;  //since a scripting language, type mentioning not necessary
console.log(w);

//obj creation
let obj= {
    name: "john",
    age : 3 
};
console.log(obj.age);

//"let" variables are block-scoped, which means that they are only accessible within the block of code in which they are declared.
let x = 10;
if (x > 5) {
  console.log("x is greater than 5");
} else {
  console.log("x is not greater than 5");
}
//console.log(x);//error dega bcz code block k bahr let variable ko use krrhe ho

//ternary operator used for printing max fxn
let a = 10;
let b = 20;
let max;
max = (a > b) ? a: b;
console.log(max);  

//FUNXTIONSSSSSSSS
//1. normal calling of a fxn
function square(s){
   return s*s;
}
console.log(square(5));

//2. arrow fxns : have smaller syntax : used for small fxn definitions
const square2 = (x) =>{
    return x*x
}
console.log(square(4));

//3. fxn mei fxn
function outerFunction(x) {
    function innerFunction() {
      // code to be executed
    }
    // more code
  }
  //When you declare a variable outside of any function, it is called a global variable, because it is available to any other code in the current document. When you declare a variable within a function, it is called a local variable, because it is available only within that function

  //Visual Studio Code uses TypeScript under the hood to make it easier to work with JavaScript.




