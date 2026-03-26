 let a = 5;
 const b = 10;
 console.log("a + b =", a + b);
 console.log("a % b =", a % b);
 console.log("a ** b =", a ** b);

 a = a + 1;
 console.log("a =", a);

 a += 4;
 console.log("a =", a); 

 let cond1 = a > b;
 let cond2 = a===10;

 console.log("cond1 && cond2 =", cond1 && cond2);

// conditional statements

 

let mode = "dark";
let color;

if(mode === "dark"){
    color = "black";

}else{
    color = "white";
}





console.log(color);


let age = 25;

if(age<18){
    console.log("minor");

}else if (age>60){
    console.log("senior");
}else{console.log("adult");}


// let num = prompt("enter a number");

// if(num % 5 === 0){
//     console.log("number is a multiple of 5");
// }else{
//     console.log("number is not a multiple of 5");
// }


let score = 85;

if(score >=90 && score <=100){
    console.log("grade A")
}else if(score >=70 && score <90){
    console.log("grade B")
}else if(score >=50 && score <70){
    console.log("grade C")
}else{console.log("grade F")}

console.log(score);

for(let i=1; i<=10; i++){
    console.log("Deev Jethwa");
}

// let sum = 0;
// for(let i=1; i<=50; i++){
//     sum = sum + i;
// }
// console.log("sum = ", sum);

// let i = 20;
// do{
//     console.log("Deev");
//     i++;
// }
// while(i<=10);

// let str = "Brad";

// for(let i of str){
//     console.log("i =", i);
// }


// for( let i = 0; i<=100; i++){
//     if( i % 2 === 0){
//         console.log("i =", i);
//     }
// }

// let gameNum = 25;

// let userNum = prompt("Enter a number between 1 and 50: ");

// while(userNum != gameNum){
//     userNum = prompt("You guessed the wrong number. Try again: ");
// }

// console.log("Congratulations! You guessed the correct number: ");

// let str = "My name is Deev";



// console.log(str[0]);

let obj = {
    name: "Deev",
    age: 17,
    city: "Ahmedabad"
}

console.log(`My name is ${obj.name}, I am ${obj.age} years old and I live in ${obj.city}.`);

console.log("Deev \n Jethwa");

// let dg = prompt("Enter your name: ");

//  let username = "@" + dg + dg.length;

// console.log(username);

let marks = [92, 87, 78, 95, 88];

console.log(marks);
console.log(marks.length);

let heroes = ["Superman", "Batman", "Wonder Woman", "Flash", "Aquaman"];

for(let idx = 0; idx < heroes.length; idx++){
    console.log(heroes[idx]);
}
let mark = [91, 85, 78, 92, 88];

let sum = 0;
for(let val of mark){
    sum += val;
}
let avg = sum / mark.length;
console.log(`average marks of the class is equal to ${avg}`);

let prices = [250, 645, 300, 900, 50];
let i = 0;
for(let val of prices){
console.log(`value of item ${i} is equal to ${val}`);
i++;
let offer = val/10;
console.log(`value of item ${i} after offer is equal to ${val - offer}`);
}

let foodItems = ["Pizza", "Burger", "Pasta", "Sushi", "Tacos"];

foodItems.push("Salad");
foodItems.pop();
console.log(foodItems);

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

//add element

arr.splice(5, 0, 99);
console.log(arr);   

//delete element

arr.splice(5, 1);
console.log(arr);

let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

companies.splice(0, 1);

companies.splice(2,1,"ola");

companies.push("Amazon");

console.log(companies); 

function myFunction(){
    console.log("My name is Deev");
    console.log("I am 17 years old");
}

// myFunction();

// function sum(x,y){
//     console.log(x + y);
// }

const arrowMul = (x,y) => {
    console.log(x * y);
}

function countVowels(str){
    let count = 0;
    for(const char of str){
        if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' ){
            count++;
        }
    }
    console.log(count);
}

let nums  = [2,3,4,5,6];

nums.forEach((num) => {
    console.log(num * num);
})

let Arr = [1,2,3,4,,5,6,7,8,9,10];

let evenArr = Arr.filter((num) => num % 2 === 0);
console.log(evenArr);

const output = Arr.reduce((res,curr) => {
    return res + curr;
})

console.log(output);

let n = prompt("Enter a number: ");
let ARr = [];

for(let i=1; i<=n; i++){
    ARr[i-1] = i;
}
console.log(ARr);

let Sum = ARr.reduce((res,curr) => {
    return res + curr;
})
console.log(Sum);

let factorial = ARr.reduce((res,curr) => {
    return res*curr;
})
console.log(factorial);