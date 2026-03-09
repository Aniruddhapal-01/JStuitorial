// console.log(`hello world`);
// window.alert(`I like pizza`);

// document.getElementById("myH1").textContent=`Hello`;
// document.getElementById("myP").textContent=`I like pizza`;

// let age= 25;
// let price = 10.999;
// let gpa=2.1;
// let firstName="Aniruddha";
// console.log(`your first name is ${firstName}`);
// console.log(typeof(gpa));
// console.log(`You are ${age} years old`);
// console.log(`The price is ${price}`);

// let online = true;
// console.log(`Bro is online : ${online} `);
// let fullName="Aniruddha Pal";
// let age = 21;
// let isStudent = false;
// document.getElementById("p1").textContent=`your name is ${fullName}`;
// document.getElementById("p2").textContent=`You are ${age} year old`;
// document.getElementById("p3").textContent=`Enrolled: ${isStudent}`; 

// let result = 1+3*2+4**2;
// console.log(result);

//How to accept user input
//1.Easy way = window prompt
//2.professional way = HTML textbox

// let username;
// username=window.prompt("What is your name?");
// console.log(username); 

// let username;
// document.getElementById("mySubmit").onclick = function(){
//     username=document.getElementById("myText").value;
//     document.getElementById("myH1").textContent=`Hello ${username}`;
// }

//type conversion= change the datatype of a value to another(string,numbers,booleans)
// let age= window.prompt("How old are you?");
// age=Number(age);
// age+=1;
// console.log(age,typeof age);

// let x="0";
// let y="0";
// let z="0";

// x= Number(x);
// y= String(y);
// z= Boolean(z);
// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

// const pi=3.14159;
// let radius;
// let circumference;

// radius = window.prompt('Enter the radius of the circle');
// radius= Number(radius);
// circumference= 2*pi*radius;
// console.log(circumference);


// let radius;
// const pi = 3.14159;
// let circumference;
// document.getElementById("mySubmit").onclick=function(){
//     radius = document.getElementById("myText").value;
//     radius= Number(radius);
//     circumference=2*pi*radius;
//     document.getElementById("myH3").textContent=circumference+"cm";
// }

//math

// let x= 3.12;
// let y=3;
// let z=1;
// let z;
// z= Math.round(x);
// z= Math.floor(x);
// z= Math.ceil(x);
// z= Math.trunc(x);
// z= Math.pow(x);
// z= Math.sqrt(x);
// z= Math.log(x);
// z= Math.sin(x);
// z= Math.cos(x);
// z= Math.tan(x);
// z= Math.abs(x);
// z= Math.sign(x);
// let max=Math.max(x,y,z);
// console.log(max);
// console.log(z);

//Random Number
// const max=100;
// const min= 50;
// let randomNum=Math.floor(Math.random()*(max-min))+min; //random number between 0 to 6
// console.log(randomNum);

//if statement

// let time = 13;
// if(time<12){
//     console.log("Good morning");
// }else{
//     console.log("Good afternoon!");
// }

// let isStudent = false;
// if(isStudent){
//     console.log("You are a student");
// }else{
//     console.log("You are not a student");
// }

//ternery operator 

// let age =81;
// let message=age>=18 ? "you're an adult" : "You're a minor";
// console.log(message);

//switch case

// let day =7;
// switch(day){
//     case 1 :
//         console.log("It is Monday");
//         break;
//     case 2:
//         console.log("It is Tuesday");
//         break;
//     case 3:
//         console.log("It is Wednesday");
//         break;
//     case 4:
//         console.log("It is Thursday");
//         break;
//     case 5:
//         console.log("It is Friday");
//         break;
//     case 6:
//         console.log("It is Saturday");
//         break;
//     case 7:
//         console.log("It is Sunday");
//         break;
//     default:
//         console.log(`${day} is not a day`);
//         break;
// }

// let testScore = 99;
// let letterGrade;

// switch(true){
//     case testScore>=90:
//         letterGrade="A";
//         break;
//     case testScore>=80:
//         letterGrade="B";
//         break;
//     case testScore>=70:
//         letterGrade="C";
//         break;
//     case testScore>=60:
//         letterGrade="D";
//         break;
//     default:
//         letterGrade="F";
// }
// console.log(letterGrade);

//string method
// let userName = "Aniruddha";
// console.log(userName.charAt(1));//return character of that index
// console.log(userName.indexOf("n")); // give first occurant index of that letter in the string
// console.log(userName.lastIndexOf("d")) // give last occurant index of that letter in the string
// console.log(userName.length); //give length of the string
// console.log(userName.trim()) // remove the pressbars(presses)
// console.log(userName.toUpperCase()); // capitalize the string
// console.log(userName.repeat(3));// repeat the string
// console.log(userName.startsWith(" "));
// let result = userName.startsWith(" ");
// if(result){
//     console.log("Your username can't begin with ' '");
// }else{
//     console.log(userName)
// }
// let result = userName.endsWith(" ");
// if(result){
//     console.log("Your username can't ends with ' '");
// }else{
//     console.log(userName)
// }

// let userName = "Aniruddha Pal";
// let result = userName.includes(" ");
// if(result){
//     console.log("Your username can't include ' '");
// }else{
//     console.log(userName)
// }

// let phoneNumber="123-456-7890"
// phoneNumber=phoneNumber.replaceAll("-","");
// console.log(phoneNumber);
// phoneNumber=phoneNumber.padStart(20,"0");
// console.log(phoneNumber);
// phoneNumber=phoneNumber.padEnd(20,"0");
// console.log(phoneNumber);

//string slicing = creating a substring from a portion of another string
//string.slice(start,end)
//string.slice(start);

// const fullName= "Bro Code";
// let firstName = fullName.slice(0,3);
// let lastName = fullName.slice(4,8);
// let firstChar = fullName.slice(0,1); // give the first character
// let lasrChar= fullName.slice(-1);
// let firstName =fullName.slice(0,fullName.indexOf(" ")) ;
// let lastName=fullName.slice(fullName.indexOf(" ")+1) ;
// console.log(firstName);
// console.log(lastName);  

// const Email= "aniruddhapal50@gmail.com";
// let userName= Email.slice(0,Email.indexOf("@"));
// let extension= Email.slice(Email.indexOf("@"));
// console.log(userName);
// console.log(extension);

//Method Chaning = calling one method after another in one continuous line of code.

// let userName = window.prompt("Enter your username: ");
//------No method of chaning-----
// userName= userName.trim();
// let letter = userName.charAt(0);
// letter = letter.toUpperCase();

// let extraChars = userName.slice(1);
// extraChars=extraChars.toLocaleLowerCase();
// userName=letter+extraChars;
// console.log(userName);

//----Method of chaning------

// userName=userName.trim().charAt(0).toUpperCase()+userName.trim().slice(1).toLocaleLowerCase();
// console.log(userName);

//logical operators = and(&&)
//                     or(||)
//                     Not(!)

// const temp =2500;
// if(temp>0 && temp<=30){
//     console.log("The weather is good");
// }
// else{
//     console.log("the weather is Bad");
// }

// const isSunny=true;
// if(isSunny){
//     console.log("It is a SUNNY day");
// } 
// else{
//     console.log("It is a CLOUDY day");
// }
// const isSunny=true;
// if(!isSunny){
//     console.log("It is a SUNNY day");
// } 
// else{
//     console.log("It is a CLOUDY day");
// }

// = assignment operator
// == comparison operator(compare if values are equal)
// === strict equality operator( compare if value & datatypes are equal)
// != inequality operator
// !== strict inequality operator 

// const PI = 3.14;
// if(PI=="3.14"){
//     console.log("That is pi");
// }else{
//     console.log("This is not pi");
// }

// const PI = 3.14;
// if(PI==="3.14"){
//     console.log("That is pi");
// }else{
//     console.log("This is not pi");
// }

// const PI = 3.14;
// if(PI!="3.14"){
//     console.log("That is not pi");
// }else{
//     console.log("This is pi");
// }


// const PI = 3.14;
// if(PI!=="3.14"){
//     console.log("That is not pi");
// }else{
//     console.log("This is pi");
// }

//while loop
// let username ="";
//  while (username === ""|| username === null){
//     username=window.prompt("Enter Your name:");
// }
// console.log(`Hello ${username}`);

// let username;
// do{
//     username=window.prompt("Enter Your name:");
// }while (username === ""|| username === null)
// console.log(`Hello ${username}`);

// let loggedin = false;
// let userName;
// let password;
//  while(!loggedin){
//     userName= window.prompt(`Enter your username: `);
//     password=window.prompt(`Enter your passward: `);
//     if(userName==="myUserName" && password==="myPassword"){
//         loggedin=true;
//         console.log("You are logged in!");
//     }
//     else{
//         console.log("Invalid credentials ! Please try again");
//     }
//     break;
// }

//for loops = repeat some code a limited amount of time

// for(let i = 0; i<=10 ; i+=2){
//     // console.log(`hello!`);
//     console.log(i);
// }

// for(let i = 1; i<=20; i++){
//     if(i==13){
//         continue;
//     }else{
//         console.log(i);
//     }
// }

// for(let i = 1; i<=20; i++){
//     if(i==13){
//         break;
//     }else{
//         console.log(i);
//     }
// }

//function

// function happyBirthday(username,age){
//     console.log("Happy Birthday to you!");
//     console.log("Happy Birthday to you!");
//     console.log(`Happy Birthday dear ${username}!`);
//     console.log("Happy Birthday to you!");
//     console.log("Happy Birthday to you!");
//     console.log(`you are ${age} year old!`);
// }
// happyBirthday("brocode",25);
// happyBirthday("spongsbob",30);
// console.log("patrik",30);

// function add(x,y){
//     let result = x+y;
//     return result;
// }
// // let answer = add(2,3);
// // console.log(answer);
// console.log(add(2,3));

// function even(number){
//     // if(number % 2 == 0){
//     //     return true;
//     // }else{
//     //     return false;
//     // }
//     return number %2 === 0? true : false;
// }
// console.log(even(12));

//variable scope = where a variable is recognized and accessible (local vs global)

// function function1(){
//     let x = 1;
//     console.log(y);
// }
// function function2(){
//     let x = 2;
//     console.log(y);
// }

// function1();
// function2(); 

//array

// let fruits = ["apple","orange","banana"];

// fruits[3]="coconut";
// fruits.push("coconut"); // add at the last index of the array
// fruits.pop(); // remove the last element
// fruits.unshift("mango"); // add at the first index
// fruits.shift();

// let numOfFruit = fruits.length;
// let index = fruits.indexOf("apple");

// console.log(index);
// console.log(numOfFruit);

// console.log(fruits);
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);
// console.log(fruits[3]);

// fruits.sort();
// fruits.sort().reverse();
// for(let i =0;i<numOfFruit;i++){
//     console.log(fruits[i]);
// }


//spread operator = allows an iterable such as an array or string to be expanded into seperate elements (unpacks the element)

// let numbers = [1,2,3,4,5];
// let maximum = Math.max(...numbers);
// let minimum = Math.min(...numbers);
// console.log(minimum);
// console.log(maximum);

// let username="Bro Code";
// let letters = [...username].join("-")
// console.log(letters);

// let fruits = ["apple","orange","banana"];
// let vegetables = ["tomato","potato","chilli"];
// let foods = [...fruits, ...vegetables,"eggs","milk"];
// console.log(foods);

//rest operator = (...rest) allow a function work with a variable numer of argumants by bundling them into an array
//                spread = expands an array into seperate elements 
//                rest = bundles seperate elements into an array

// function openFridge(...foods){
//     console.log(foods);
// }
// function getFood(...foods){
//     return foods;
// }
// const food1 ="pizza";
// const food2 ="hamburger";
// const food3 ="hotdog";
// const food4 ="sushi";
// const food5 = "ramen";
// // openFridge(food1,food2,food3,food4,food5);

// const foods=getFood(food1,food2,food3,food4,food5);
// console.log(foods);

// function sum(...numbers){
//     let result =0;
//     for(let number of numbers){
//         result+=number;
//     }
//     return result;
// }
// const total = sum(1,2,3,4,5);
// console.log(`Your total is ${total}`);

// function avg(...numbers){
//     let result=0;
//     // let c=0;
//     for(let number of numbers){
//         result=result+number;
//         c++;
//     }
//     // return result/c;
//     return result/numbers.length;
// }

// let average = avg(2,2,1,3);
// console.log(average);


// function combineString(...strings){
//     return strings.join(" ");
// }
// const fullName=combineString("Mr.","Spongebob","Squarepants","III");
// console.log(fullName);


// callback = a function that is passed as an argument to another function
// used to handle asynchronous operation
// 1.Reading a file
// 2.Network request
// 3.Interacting with database
// "Hey when you are done, call this next."

// hello(wait);

// function hello(callback){
//     console.log("Hello!");
//     callback();
// }
// function leave(){
//     console.log("leave!");
// }
// function goodbye(){
//     console.log("Goodbye!");
// }
// function wait(){
//     console.log("Wait!");
// }


// function sum(callBack , x ,y){
//     let result = x+y;
//     callBack(result);
// }

// function displayConsole(result){
//     console.log(result);
// }
// function displayPage(result){
//     document.getElementById("myH1").textContent = result;
// }

// sum(displayPage, 1, 2);


//for each ( ) = method used to iterate over the elements of an array and apply a specified function (callback) to each element

// let numbers =[1,2,3,4,5];

// numbers.forEach(display);

// function double(element,index,array){
//     array[index]=element*2;
// }

// function triple(element,index,array){
//     array[index]=element*3;
// }

// function square(element,index,array){
//     array[index]=Math.pow(element,2);
// }

// function cube(element,index,array){
//     array[index]=Math.pow(element,3);
// }

// function display(element){
//     console.log(element);
// }


// let fruits = ["banana","apple","mango","orange"];

// fruits.forEach(capitalize);
// // fruits.forEach(lowercase);
// // fruits.forEach(upperCase);
// fruits.forEach(display);

// function upperCase(element , index , array){
//     array[index]=element.toUpperCase();
// }

// // Corrected parameter order: element, index, array
// function lowercase(element, index, array){
//     array[index]= element.toLowerCase();
// }

// function capitalize(element,index,array){
//     array[index] = element.charAt(0).toUpperCase()+ element.slice(1)
// }

// function display(element){
//     console.log(element);
// }

// .map() = accepcts a callback and applies that function to each element of an array, then return a new array

// const numbers = [1,2,3,4,5];
// const squares = numbers.map(square);
// const cubes = numbers.map(cube);

// console.log(cubes);
// console.log(squares);

// function square(element){
//     return Math.pow(element,2);
// }

// function cube(element){
//     return Math.pow(element,3);
// }


// by foreach method  // return the elements by folloeing these steps

// const students = ["Aniruddha","Sayan","Ranit","Pratanu"];

// students.forEach(upperCase);
// students.forEach(display)

// function upperCase(element,index,array){
//     array[index]=element.toUpperCase();
// }

// function display(element){
//     console.log(element);
// }

// by map method   // return whole new array

// const students = ["Aniruddha","Sayan","Ranit","Pratanu"];

// const capitalizeStudents = students.map(uppercase);
// console.log(capitalizeStudents);

// const smallStudents = students.map(lowercase);
// console.log(smallStudents);

// function uppercase(element){
//     return element.toUpperCase();
// }

// function lowercase(element){
//     return element.toLowerCase();
// }


// const dates = ["2024-1-10","2025-2-28","2026-3-30"];

// const formattedDates = dates.map(formatDates);
// console.log(formattedDates);

// function formatDates(elements){
//     const parts = elements.split("-");
//     return `${parts[1]}/${parts[2]}/${parts[0]}`;
// }

// .filter() = creates a new array by filtering out elements 

// let numbers = [1,2,3,4,5,6,7];
// let evenNums = numbers.filter(isEven);
// console.log(evenNums);

// let oddNums = numbers.filter(isOdd);
// console.log(oddNums);

// function isEven(element){
//     return element %2 === 0 ; // let the return statement is true then the array is filter by .filter() function
// }

// function isOdd(element){
//     return element %2 != 0 ; // let the return statement is true then the array is filter by .filter() function
// }

// let ages = [16,17,18,18,19,20,60];
// const selectAdults = ages.filter(checkAge);
// console.log(selectAdults);

// function checkAge(age){
//     return age>=18;
// }

// const words = ["apple","orange","banana","kiwi","pomegranate","coconut"];

// const shortWords = words.filter(getShortWords);
// const longWords = words.filter(getLongWords);

// console.log(shortWords);
// console.log(longWords);

// function getShortWords(element){
//     return element.length <= 6;
// }

// function getLongWords(element){
//     return element.length > 6;
// }

// .reduce() = reduce the elements of an array to a single value


// const prices =[5, 30, 10, 25, 15, 20];

// const total = prices.reduce(sum);

// console.log(`${total.toFixed(2)}`);

// function sum(previous,next){
//     return previous+next;
// }

//max value in the array by reduce method

// const grades = [75,50,90,80,65,95];

// const max = grades.reduce(getMax);
// const min = grades.reduce(getMin);

// console.log(max);
// console.log(min);

// function getMax(accumulator,element){
//     return Math.max(accumulator,element);
// }

// function getMin(accumulator,element){
//     return Math.min(accumulator,element);
// }

//function declaration => define a reusable block of code that performs a specific task

// function hello(){
//     console.log("Hello");
// }


//function expressions => a way to define function as values or variables

// const hello = function( ){
//     console.log("hello");
// }

// hello();
// setTimeout("hello",3000);  // by callback

// setTimeout(function(){
//     console.log("Hello");   //for function in the place of callback
// },3000);

// const number = [1,2,3,4,5,6];
// const squares=number.map(function square(element){
//     return Math.pow(element,2);
// });

// const cubes = number.map(function cube(element){
//     return Math.pow(element,3);
// });

// const evenNumbers=number.filter(function checkEven(element){
//     return element%2===0;
// });

// const oddNumbers = number.filter(function checkOdd(element){
//     return element%2 !==0;
// });

// const total = number.reduce(function sum(accumulator,element){
//     return accumulator+element;
// });

// console.log(squares);
// console.log(cubes);
// console.log(evenNumbers);
// console.log(oddNumbers);
// console.log(total);

// arrow function => a consise way to write a unction expression good for simple functions that you use only once (parameters) => some code

//by calling

// function hello(){
//     console.log("Hello!");
// }
// hello()

//by function expression

// const hello = function(){
//     console.log("Hello");
// }

// hello();


//arrow function 

// const hello = (name,age)=> {
//     console.log(`Hello ${name}`);
//     console.log(`You are ${age} years old`);
// };

// hello("Ani",21);

// setTimeout(function (){
//     console.log("hello");
// },3000);

//by arrow function

// setTimeout(()=>console.log("Hello!"),3000);

// const numbers = [1,2,3,4,5,6];
// const squares = numbers.map((element)=>Math.pow(element,2));
// const cubes = numbers.map((element)=>Math.pow(element,3));
// const evenNums = numbers.filter((element)=> element%2===0);
// const oddNums = numbers.filter((element)=> element%2!==0);
// const total = numbers.reduce((accumulator,element)=> accumulator+element);
// console.log(squares);
// console.log(cubes);
// console.log(evenNums);
// console.log(oddNums);
// console.log(total);


// objects = A collection of related properties and /or methods can represents real world objects (people ,products,places)
// object ={key:value
//          function()}

// const person1 ={
//     firstName : "Aniruddha",
//     lastName: "Pal",
//     age : 21,
//     isEmployed : false,
//     sayHello: function(){console.log(`Hi I am Aniruddha`)}, 
//     eat : function(){console.log("I'm eating a krabby paatty")},
// }

// const person2 ={
//     firstName : "Aniket",
//     lastName: "Pal",
//     age : 27,
//     isEmployed : true,  
//     sayHello: ()=>{console.log(`Hi I am Aniket...`)},
//     eat : ()=>{console.log("I am eating a burger")}
// }

// console.log(person1.firstName);
// console.log(person1.lastName);
// console.log(person1.age);
// console.log(person1.isEmployed);


// console.log(person2.firstName);
// console.log(person2.lastName);
// console.log(person2.age);
// console.log(person2.isEmployed);

// person1.eat();
// person2.eat();



//this = reference to the object where THIS is used (the object depends on the immediate context)
//       person.name = this.name

// const person1 ={
//     name : "Aniruddha",
//     favFood : "Biriyani",
//     sayHello : function (){console.log(`Hi! I am ${this.name}`)},
//     eat : function (){console.log(`${this.name} is eating ${this.favFood}`)},
// };

// const person2 ={
//     name : "Ani",
//     favFood : "Biriyani",
//     sayHello : function (){console.log(`Hi! I am ${this.name}`)},
//     eat : function (){console.log(`${person2.name} is eating ${this.favFood}`)},
// }

// person1.eat();
// person2.eat();

// constructor = special method for defining the properties and methods of object

// function car(a, b, c, d){
//     this.make = a,
//     this.model = b,
//     this.year = c,
//     this.color = d,
//     this.drive = function(){
//         console.log(`You drive the ${this.model}`);
//     }
// }

// const car1 = new car ("Ford" , "Mustang" ,2024 ,"red");
// const car2 = new car ("Chevrolet" , "Camaro" , 2025, "Blue");
// const car3 = new car ("Dodge" , "Charger" , 2026, "Silver");

// console.log(car1.make);
// console.log(car1.model);
// console.log(car1.year);
// console.log(car1.color);

// console.log(car2.make);
// console.log(car2.model);
// console.log(car2.year);
// console.log(car2.color);

// console.log(car3.make);
// console.log(car3.model);
// console.log(car3.year);
// console.log(car3.color);

// car1.drive();
// car2.drive();
// car3.drive();

//class = (E56 feature) provudes a more structured and cleaner way to work with objects compared to traditional constructor functions
// ex. statis keyword , encapusulation , inheritance

// class products{
//     constructor (name,price){
//         this.name = name;
//         this.price = price;
//     }
//     displayProducts(){
//         console.log(`Product : ${this.name}`);
//         console.log(`Price : $${this.price.toFixed(2)}`);
//     }
//     calculateTotal(salesTax){
//         return this.price +(this.price*salesTax);
//     }
// }

// const salesTax = 0.05;

// const product1 = new products("Shirt",19.99);
// const product2 = new products("Pants",22.50);
// const product3 = new products("Underwear",100.00);

// product3.displayProducts();

// const total = product3.calculateTotal(salesTax);
// console.log(`Total price (with tax): $${total.toFixed(2)}`);


//static = keyword that defines properties or methods that belong to a class itself rather than the objects created from that class (class owns anything static,not the objects)

// class MathUtil{
//     static PI = 3.14159;
//     static getDiameter(radius){
//         return radius*2;
//     }
//     static getCircumference(radius){
//         return 2*this.PI*radius;
//     }
// }

// // const MathUtil = new MathUtil(); // no need to write any object like this cause static keywordis used
// console.log(MathUtil.PI);
// console.log(MathUtil.getDiameter(10));
// console.log(MathUtil.getCircumference(10));

// class user{
//     static userCount = 0;
//     constructor(username){
//         this.username=username;
//         user.userCount++;
//     }
//     static getUserCount(){
//         console.log(`There are ${user.userCount} users online`)
//     }
//     sayHello(){
//         console.log(`Hello, my username is ${this.username}`);
//     }
// }

// const user1 = new user("Aniruddha");
// const user2 = new user("Ani");

// console.log(user1.username);
// console.log(user2.username);
// user.getUserCount();

//inheritance = allow a new clas to inherit properties and methods from an exsisting class(parent -> child)  helps with code reusability

// class Animal{
//     alive = true;

//     eat(){
//         console.log(`This ${this.name} is eating`);
//     }
//     sleep(){
//         console.log(`This ${this.name} is sleeping`);
//     }
// }

// class Rabbit extends Animal{
//     name = "rabbit";

//     run(){
//         console.log(`This ${this.name} is running`)
//     }
// }

// class Fish extends Animal{
//     name = "fish";

//     run(){
//         console.log(`This ${this.name} is swimming`)
//     }
// }

// class Hawk extends Animal{
//     name = "hawk";

//     run(){
//         console.log(`This ${this.name} is flying`)
//     }
// }

// const rabbit = new Rabbit();
// const fish = new Fish();
// const hawk = new Hawk();

// console.log(rabbit.alive);
// rabbit.eat();
// rabbit.run();
// rabbit.sleep();

// console.log(fish.alive);
// fish.eat();
// fish.sleep();
// fish.run();

// console.log(hawk.alive);
// hawk.eat();
// hawk.sleep();
// hawk.run();

//super = keyword is used in classes to call the constructor or access the properties and methods of a parent (superclass)
//        this = this object
//        super = the parent

// class Animal{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     move(speed){
//         console.log(`This ${this.name} moves at a speed of ${speed} mph`);
//     }
// }
// class Rabbit extends Animal{
//     constructor(name,age,runSpeed){
//         super(name,age);
//         this.runSpeed = runSpeed;
//     } 

//     run(){
//         console.log(`This ${this.name} can run`);
//         super.move(this.runSpeed);
//     }

// }
// class Fish extends Animal{
//     constructor(name,age,swimSpeed){
//         super(name,age);
//         this.swimSpeed = swimSpeed;
//     }
//     swim(){
//         console.log(`This ${this.name} can swim`);
//         super.move(this.swimSpeed);
//     }
// }
// class Hawk extends Animal{
//     constructor(name,age,flySpeed){
//         super(name,age);
//         this.flySpeed = flySpeed;
//     }
//     fly(){
//         console.log(`This ${this.name} can fly`);
//         super.move(this.flySpeed);
//     }
// }

// const rabbit = new Rabbit ("Rabbit",1,25);
// const fish = new Fish ("Fish",2,12);
// const hawk = new Hawk ("Hawk",3,50);

// // console.log(rabbit.name);
// // console.log(rabbit.age);
// // console.log(rabbit.runSpeed);

// hawk.fly();


//getter = special method that make a property readable
//setter = special method that makes a property writable

//validate and modify a value when reading/writing a property
//  class Rectangle{
//     constructor(width,height){
//         this.width = width;
//         this.height = height;
//     }

//     set width(newWidth){
//         if(newWidth>0){
//             this._width = newWidth;
//         }else{
//             console.error("Width must be a positive number");
//         }
//     }
//     set height(newHeight){
//         if(newHeight>0){
//             this._height = newHeight;
//         }else{
//             console.error("Height must be a positive number");
//         }
//     }

//     get width(){
//         return this._width.toFixed(1);
//     }

//     get height(){
//         return this._height.toFixed(1);
//     }

//     get area(){
//         return (this._width* this._height).toFixed(1);
//     }
//  }

// const rectangle = new Rectangle(3,4);

// rectangle.width= -100;
// rectangle.height= "pizza";

// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);


//example 2

// class Person{
//     constructor(firstName,lastName,age){
//         this.firstName = firstName;
//         this.lastName = lastName;
//         this.age = age;
//     }
//     set firstName(newFirstName){
//         if(typeof newFirstName === "string" && newFirstName.length>0){
//             this._firstName = newFirstName;
//         }else{
//             console.error("First name must be a nn-empty string");
//         }
//     }

//     set lastName(newLastName){
//         if(typeof newLastName === "string" && newLastName.length>0){
//             this._lastName = newLastName;
//         }else{
//             console.error("Last name must be a nn-empty string");
//         }
//     }

//     set age(newAge){
//         if(typeof newAge === "number" && newAge>=0){
//             this._age = newAge;
//         }else{
//             console.log("Age must be a non-negative number");
//         }
//     }

//     get firstName(){
//         return this._firstName;
//     }

//     get lastName(){
//         return this._lastName;
//     }

//     get fullName(){
//         return (this._firstName+" "+this._lastName);
//     }

//     get age(){
//         return this._age;
//     }
// }

// const person = new Person(420,69,"pizza");

// console.log(person.firstName);
// console.log(person.lastName);
// console.log(person.age);

//destructuring = extract values from arrays and objects,then assign them to variables in a convenient way
               // [] = to performn array destructuring
               // {} = to perform object destructing

//Example 1

//swap the value of two variables

// let a= 1;
// let b = 2;

// [a,b] = [b,a];

// console.log(a);
// console.log(b);

// swap 2 elements in an array

// const colors = ["red","green","blue","black","white"];
// // [colors[0],colors[4]]=[colors[4],colors[0]];

// // console.log(colors);

// const [firstColor ,secondColor , thirdColor,...extraColors]=colors;
// console.log(firstColor);
// console.log(secondColor);
// console.log(thirdColor);
// console.log(extraColors); //give another array with remaining array element


// example 3

// function displayPerson({firstName , lastName , age , job = "Unemployed"}){
//     console.log(`name: ${firstName} ${lastName}`);
//     console.log(`age: ${age}`);
//     console.log(`job: ${job}`);
// }


// const person1 ={
//     firstName:"Aniruddha",
//     lastName : "Pal",
//     age:21,
//     job:"Engineer",
// }

// const person2 ={
//     firstName:"Aniket",
//     lastName : "Pal",
//     age:27,
//     job:"Doctor",
// }

// displayPerson(person1);

// // const {firstName ,lastName ,age,job}=person2

// // console.log(firstName);
// // console.log(lastName);
// // console.log(age);
// // console.log(job);

//nested objects = objects inside of other objects.
// allows you to represent more complex data structures child object is enclosed by a parent object
//person{Address{},contactInfo{}} 
//shoppigCart{keyboard{},Mouse{},Monitor{}}

// const person = {
//     fullName:"Aniruddha Pal",
//     age:30,
//     isStudent: true,
//     hobbies:["reading","movies","chess"],
//     address:{
//         street: "MG Road",
//         city:"kolkata",
//         country: "India",
//     }
// }

// for(const property in person.address){
//     console.log(person.address[property]);
//}

// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isStudent);
// console.log(person.hobbies[2]);
// console.log(person.address.city)


//nested object

// class Person{
//     constructor(name,age,...address){
//         this.name =name;
//         this.age = age;
//         this.address =new Address(...address);
//     }
// }

// class Address{
//     constructor(street,city,country){
//         this.street = street,
//         this.city = city,
//         this.country = country
//     }
//     set(newStreet){
//         if(typeof newStreet === "string" && newStreet.length>0){
//             this._street = newStreet;
//         }else{
//             console.error("can not enter empty string");
//         }
//     }
//     get(){
//         return this._street;
//     }
// }

// const person1 = new Person("Aniruddha",21,"MG Road","Kolkata","India");
// const person2 = new Person("Aniket",27,"BT Road","Kolkata","India");

// console.log(person1.address._street);

// const fruits = [{name : "apple" , color: "red" , calories: 95},
//                 {name : "banana" , color: "yellow" , calories: 45},
//                 {name : "mango" , color: "orange" , calories: 105},
//                 {name : "pineapple" , color: "yellow" , calories: 159},
//                 {name : "guava" , color: "green" , calories: 37}];

// fruits.push({name : "litchi" , color: "red" , calories: 62})
// console.log(fruits);
// //------- for each()-------
// fruits.forEach(fruit => console.log(fruit));    

//---------map---------

// const fruitsName = fruits.map(fruit => fruit.name);
// console.log(fruitsName)

//---------filter()---------

// const yellowFruits = fruits.filter(fruit => fruit.color === "yellow");
// console.log(yellowFruits);

//---------reduce()---------
// const maxFruit = fruits.reduce((max,fruit)=>
//     fruit.calories > max.calories ? fruit : max
// );
// console.log(maxFruit.calories);
// const minFruit = fruits.reduce((min,fruit)=>
//     fruit.calories < min.calories ? fruit : min
// );
// console.log(minFruit.calories);

//sort

// let numbers = [1,10,2,9,3,8,4,7,5,6];

// // numbers.sort((a,b)=>a-b);

// // console.log(numbers);

// numbers.sort((a,b)=>b-a);

// console.log(numbers);

// const people = [{name : "Aniruddha", age:21, gpa :8.42},
//                 {name : "Aniket", age:27, gpa :9.42},
//                 {name : "Anirban", age:20, gpa :8.49},
//                 {name : "Animita", age:26, gpa :9.2}];

// // people.sort((a,b)=>a.gpa - b.gpa);
// // people.sort((a,b)=>a.age - b.age);
// people.sort((a,b)=>a.name.localeCompare(b.name));
// console.log(people);


//Fisher-Yates algorithm

// const cards =['A',2,3,4,5,6,7,8,9,10,'3','Q','K'];

// suffle(cards);

// cards.sort(()=>Math.random() - 0.5);

// console.log(cards);

// function suffle(array){
//     for(let i = array.length-1;i>0;i--){
//         const random = Math.floor(Math.random()*(i+1));
//         [array[i],array[random]]=[array[random],array[i]];
//     }
// }

//DATE(year,month,hour,minute,second,ms) 

// const date = new Date();
// const date = new Date(2025,0,1,2,3,4,5);
// const date = new Date("2025-01-02T12:00:00Z");
// const date = new Date(0);
// const date = new Date(170000000);

// console.log(date);

// const date = new Date();

// date.getFullYear(2024);
// date.setMonth(0);
// date.setDate(1);
// date.setHours(2);
// date.setMinutes(3);
// date.setSeconds(3);

// console.log(date);


// const date1 = new Date("2023-12-31");
// const date2 = new Date("2024-01-01");

// if(date2 > date1){
//     console.log("Happy new year");
// }



//closure = A function defined of another function the inner function hass access to the variables and the scope of the other function .
// Allow for private variables and state maintenance 
// Used frequently in js frameworks : React , Vue , Angular

// function outer(){
//     let message = "Hello";
//     function inner(){
//         console.log(message);
//     }
//     inner();
// }

// message = "goodbye";

// outer();
// console.log(message);


// function creatCounter(){
//     let count =0;
//     function increment(){
//         count ++;
//         console.log(`count increased to ${count}`);
//     }
//     function getCount(){
//         return count;
//     }
//     return {increment,getCount};
// }

// const counter = creatCounter();

// counter.increment();
// counter.increment();
// counter.increment();

// console.log(`The current count is ${counter.getCount()}`);

//game

// function createGame(){
//     let score = 0;

// function increaseScore(points){
//     score += points;
//     console.log(`+${points}pts`);
// }

// function decreaseScore(points){
//     score -= points;
//     console.log(`-${points}pts`);
// }

// function getScore(){
//     return score;
// }
// return {increaseScore,decreaseScore,getScore};
// }

// const game = createGame();

// game.increaseScore(5);
// game.increaseScore(6);
// game.decreaseScore(3);
// console.log(`The final score is ${game.getScore()}`);

//setTimeOut(callback,delay)

// setTimeout(function(){window.alert(`Hello`)},3000);
// const timeoutId=setTimeout(()=>window.alert(`Hello`),3000);
// clearTimeout(timeoutId);


// let timeoutId;

// function start(){
//     timeoutId =  setTimeout(()=>window.alert(`Hello`),3000);
//     console.log("starter");
// }

// function end(){
//     clearTimeout(timeoutId);
//     console.log("clear");
// }

//Es6 Module = An external file that contains reusable code that can be imported into other javascript files.
// write reusable code for many different apps. can contain variables, classes, functions ... and more introduce as a part of ECMAScript 2015 update 

//see in ES6MOLUDE folder

//synchronous = Executes line by line consecutively in a sequential manner code that waits for an operation to complete

//asynchronous = Allows multiple operations to be performed concurrently without waiting doesn't block the execution flow and allows the program to continye (I/O operations,network requests, fetching data) Handle With : Callbacks, Promises , Asunc/Await

// function func1(callback){
//     setTimeout(()=> {console.log("Task 1");
//                      callback()},3000);
// }


// // setTimeout(()=>console.log("Task 1"),3000);

// function func2(){
//     console.log("task 2");
//     console.log("task 3");
//     console.log("task 4");
// }

// func1(func2);

//Error = An oject that is create to represent a problem that occurs occur often with user input or establishing a connection

//try{ } = Enclose code that might potentially cause an error
//catch{ } = catch and handle any thrown Errors from try{ }
//finally{ } = (optional) Always executes. used mostly for clean up ex. close files, close connections , release resources

// try{
// console.log("hello");
// // console.log(x);
// //network errors
// //Promises rejection
// //security errors
// }
// catch(error){
//     // console.log(error);
//     console.error(error);
// }
// finally{
//     console.log("This always executes");
// }
// console.log("You have reached the end!");
// try{
// const dividend = Number(window.prompt("Enter a dividend: "));
// const divisor = Number(window.prompt("Enter a divisor"));

// if(divisor==0){
//     throw new Error ("You can't divide by zero");
// }
// if(isNaN(dividend)|| isNaN(divisor)){
//     throw new Error("Value must be number");
// }

// const result = dividend/divisor;
// console.log(result);
// }
// catch(error){
//     console.error(error);
// }

// console.log("You have reached the end!");

// DOM = DOCUMENT OBJECT MODEL
//Object{} that represents the page you see in the web browser and provides you with an API to interact with it.
//web browser constructs the DOM when it loads an HTML  document,and structures all the elements in a tree-like representation.
//javascript can access the DOM to dynamically change the content,structure and style of a web page


// document.title = "My website";
// document.body.style.backgroundColor = "hsl(0,0%,15%)";
// console.dir(document);

// const username = "";
// const welcomeMsg = document.getElementById("welcome-msg");
// welcomeMsg.textContent += username === "" ? `Guest` : username; 


//element selectors = Methods used to target and manipulate HTML elements They allow you to select one or multiple HTML elements from the DOM

// 1.document.getElementById() //element or null
// 2.document.getElementsByClassName() //html collection
// 3.document.getElementsByTagName() //html collection
// 4.document.querySelector() //element or null
// 5.document.querySelectorAll() // nodelist

// const myHeading = document.getElementById("my-heading");
// myHeading.style.backgroundColor ="yellow";
// myHeading.style.textAlign = "center"

// const fruits = document.getElementsByClassName("fruits");
// fruits[1]. style . backgroundColor = "yellow";

// for(let fruit of fruits){
//     fruit.style.backgroundColor = "yellow";
// }

// Array.from(fruits).forEach(fruit => {
//     fruit.style.backgroundColor = "red";
// });


// const h4Elements = document.getElementsByTagName("h4");
// console.log(h4Elements);
// const liElements = document.getElementsByTagName("li");


// Array.from(h4Elements).forEach((element)=>{
//     element.style.backgroundColor = "green";
// });

// Array.from(liElements).forEach((element)=>{
//     element.style.backgroundColor = "yellow";
// });

// const elements = document.querySelector(".fruits");
// const item = document.querySelector("ul");

// elements.style.backgroundColor = "yellow";
// item.style.backgroundColor = "red";

// const fruits = document.querySelectorAll(".fruits");

// fruits[0].style.backgroundColor = "yellow"

// const foods = document.querySelectorAll("li");
// foods.forEach(food => {
//     food.style.backgroundColor = "green";
// });

// DOM  Navigation = The process of traversing and accessing different elements within the DOM tree structure. It allows you to move between parent, child, and sibling elements to manipulate or retrieve information from specific parts of the document.
//The process of navigating through the structure of an html document using javascript
//.firstElementChild
//.lastElementChild
//.previousElementChild
//.parentElement
//.children

// const element = document.getElementById("fruits");
// const firstChild = element.firstElementChild;
// firstChild.style . backgroundColor = "yellow";

// const ulElements = document.querySelectorAll("ul");

// ulElements.forEach((ulElement)=>{
//     const firstChild = ulElement.firstElementChild;
//     firstChild.style.backgroundColor = "yellow";
// });

// const element = document.getElementById("fruits");
// const lastChild = element.lastElementChild;
// lastChild.style.backgroundColor = "yellow"; 

// const ulElements = document.querySelectorAll("ul");

// ulElements.forEach((ulElement)=>{
//     const lastChild = ulElement.lastElementChild;
//     lastChild.style.backgroundColor = "yellow";
// })

//nextElementSibling

// const element = document.getElementById("apple");
// const nextSibling = element.nextElementSibling;
// nextSibling.style.backgroundColor = "yellow"; 

// const element = document.getElementById("fruits");
// const nextSibling = element.nextElementSibling;
// nextSibling.style.backgroundColor = "yellow"; 

//previousElementSibling

// const element = document.getElementById("orange");
// const prevSibling = element.previousElementSibling;
// prevSibling.style.backgroundColor = "yellow"; 

// const element = document.getElementById("vegetables");
// const prevSibling = element.previousElementSibling;
// prevSibling.style.backgroundColor = "yellow"; 

//parentElement

// const element = document.getElementById("apple");
// const parent = element.parentElement;
// parent.style.backgroundColor = "yellow";

// const element = document.getElementById("icecream");
// const parent = element.parentElement;
// parent.style.backgroundColor = "yellow";

//children

// const element =document.getElementById("fruits");
// const children = element.children;

// children[1].style.backgroundColor = "red";

// Array.from(children).forEach((child)=>{
//     child.style.backgroundColor = "yellow";
// });

//Add and change HTML

// Step1 create the element

// const newH1 = document.createElement("h1");

// const newListItem = document.createElement("li");

// step2 add attributes/properties

// newH1.textContent = "I like Pizza";
// newH1.id = " myH1";
// newH1.style.color = "tomato";
// newH1.style.textAlign = "center";

// newListItem.textContent = "coconut";
// newListItem.id ="coconut";
// newListItem.style.fontSize = "2rem";
// newListItem.style.fontWeight = "bold";
// newListItem.style.backgroundColor = "lightgreen";

// step3 append element to dom

// document.body.append(newH1);
// document.body.prepend(newH1);
// document.getElementById("box1").append(newH1);
// document.getElementById("box1").prepend(newH1);
// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1,box2) //newElement,currentElement
// const boxes = document.querySelectorAll(".box");
// document.body.insertBefore(newH1,boxes[1]);

// document.body.append(newListItem);
// document.getElementById("fruits").prepend(newListItem);
// document.getElementById("fruits").append(newListItem);
// document.getElementById("fruits").insertBefore(newListItem,document.getElementById("banana"));

// const listItems =document.querySelectorAll("#fruits li");
// document.getElementById("fruits").insertBefore(newListItem,listItems[2]);

// remove html element

// document.getElementById("box1").removeChild(newH1)
// document.getElementById("fruits").removeChild(newListItem);

//eventListener = listen for specific events to create interactive web pages
//events : click,mouseover,mouseout
//.addEventListener(event,callback);

// const myBox = document.getElementById("myBox");
// const myButton = document.getElementById("myButton");

// function changeColor(event){
//     event.target.style.backgroundColor ="tomato";
//     event.target.textContent = "OUCH! 😥"
// }

// myBox.addEventListener("click",changeColor);

// myBox.addEventListener("click",function(event){
//     event.target.style.backgroundColor ="tomato";
//     event.target.textContent = "OUCH! 😥"
// });

// myBox.addEventListener("click", event =>{
//     event.target.style.backgroundColor ="tomato";
//     event.target.textContent = "OUCH! 😥";
// });

// myBox.addEventListener("mouseover",event=>{
//     event.target.style.backgroundColor = "yellow";
//     event.target.textContent = "Don't do it 😒";
// })

// myBox.addEventListener("mouseout",event=>{
//     event.target.style.backgroundColor = "lightgreen";
//     event.target.textContent = "click me 😄";
// })

// myButton.addEventListener("click", event =>{
//     myBox.style.backgroundColor ="tomato";
//     myBox.textContent = "OUCH! 😥";
// });

// myButton.addEventListener("mouseover",event=>{
//     myBox.style.backgroundColor = "yellow";
//     myBox.textContent = "Don't do it 😒";
// });

// myButton.addEventListener("mouseout",event=>{
//    myBox.style.backgroundColor = "lightgreen";
//     myBox.textContent = "click me 😄";
// });

//Key event => keydown , keyup

// document.addEventListener("keydown",event => {
//     console.log(`Key down = ${event.key}`);
// });

// document.addEventListener("keyup",event => {
//     console.log(`Key up = ${event.key}`);
// });

// const myBox = document.getElementById("myBox");


// document.addEventListener("keydown",event => {
//     myBox.textContent = "😮";
//     myBox.style.backgroundColor = "tomato";
// });

// document.addEventListener("keyup",event => {
//     myBox.textContent = "😄";
//     myBox.style.backgroundColor = "lightblue";
// });


//mini game


// const myBox = document.getElementById("myBox");
// const moveAmount = 10;

// let x = 0;
// let y = 0;

// document.addEventListener("keydown",event => {
//     myBox.textContent = "😮";
//     myBox.style.backgroundColor = "tomato";
// });

// document.addEventListener("keyup",event => {
//     myBox.textContent = "😄";
//     myBox.style.backgroundColor = "lightblue";
// });

// document.addEventListener("keydown",event => {
//     if(event.key.startsWith("Arrow")){

//         event.preventDefault();


//         switch(event.key){
//             case "ArrowUp":
//                 y -= moveAmount;
//                 break;
//             case "ArrowDown":
//                 y += moveAmount;
//                 break;
//             case "ArrowLeft":
//                 x -= moveAmount;
//                 break;
//             case "ArrowRight":
//                 x += moveAmount;
//                 break;
//         }

//         myBox.style.top = `${y}px`;
//         myBox.style.left = `${x}px`;
//     }
// });

//show and hide in html

//do not reverse the space use in read more link things

// const myButton = document.getElementById("myButton");
// const myImg = document.getElementById("myImg");

// myButton.addEventListener("click",event => {
//     if(myImg.style.display === "none"){
//         myImg.style.display = "block";
//         myButton.textContent = "Hide";
//     }
//     else{
//         myImg.style.display = "none";
//         myButton.textContent = "Show";
//     }
// })

//reserve hide space

// const myButton = document.getElementById("myButton");
// const myImg = document.getElementById("myImg");

// myButton.addEventListener("click",event => {
//     if(myImg.style.visibility === "hidden"){
//         myImg.style.visibility = "visible";
//         myButton.textContent = "Hide";
//     }
//     else{
//         myImg.style.visibility = "hidden";
//         myButton.textContent = "Show";
//     }
// });



//NodeList = static collection of HTML elements by (id,class,element) can be created by using querySeceltorAll() similar to an array, but no (map,filter,reduce) NodeList won't update to automatically reflect changes

// let buttons = document.querySelectorAll(".myButton");

//Add html and css properties

// buttons.forEach(button => {
//     button.style.backgroundColor = "green";
//     button.textContent += "😄"
// });

//click eventlistener

// buttons.forEach(button => {
//     button.addEventListener("click", event => {
//         event.target.style.backgroundColor = "tomato";
//     });
// });

//mouseover + mouseout event listener

// buttons.forEach(button => {
//     button.addEventListener("mouseover", event =>{
//         event.target.style.backgroundColor = "hsl(205,100%,40%)";
//     });
// });

// buttons.forEach(button => {
//     button.addEventListener("mouseout", event =>{
//         event.target.style.backgroundColor = "hsl(205,100%,60%)";
//     });
// });

// add new elements

// const newButton = document.createElement("button"); // step 1
// newButton.textContent = "Button 5";  //step 2
// newButton.classList = "myButton";
// document.body.appendChild(newButton);  //step 3

// buttons = document.querySelectorAll(".myButton");
// console.log(buttons);

//remove an element

// buttons.forEach(button => {
//     button.addEventListener("click",event => {
//         event.target.remove();
//         buttons=document.querySelectorAll(".myButton");
//         console.log(buttons);
//     });
// });

//classList = Element property in javascript used to interact with an element's list of classes (css classes) Allow you to make resuable classes for many elements across your webpage.

//add()
//remove()
//toggle(Remove if present, Add if not)
//conatins()

// const myButton = document.getElementById("myButton");
// const myH1 = document.getElementById("myH1");

// myButton.classList.add("enabled");
// myButton.classList.remove("enabled")

// myButton.classList.add("hover");

// myButton.addEventListener("mouseover",event=>{
//     event.target.classList.add("hover");
// });

// myButton.addEventListener("mouseout",event=>{
//     event.target.classList.remove("hover");
// });

// myButton.addEventListener("mouseover",event=>{
//     event.target.classList.toggle("hover");
// });

// myButton.addEventListener("mouseout",event=>{
//     event.target.classList.toggle("hover");
// });


// myButton.classList.add("enabled");
// myH1.classList.add("enabled");

// myButton.addEventListener("click", event => {

//     if(event.target.classList.contains("disabled")){
//         event.target.textContent += "🤬";
//     }else{
//         event.target.classList.replace("enabled","disabled");
//     }
// });


// myH1.addEventListener("click", event => {

//     if(event.target.classList.contains("disabled")){
//         event.target.textContent += "🤬";
//     }else{
//         event.target.classList.replace("enabled","disabled");
//     }
// });

// let buttons = document.querySelectorAll(".myButtons");

// buttons.forEach(button => {
//     button.classList.add("enabled");
// });

// buttons.forEach(button => {
//     button.addEventListener("mouseover",event => {
//         event.target.classList.toggle("hover");
//     });
// });

// buttons.forEach(button => {
//     button.addEventListener("mouseout",event => {
//         event.target.classList.toggle("hover");
//     });
// });

// buttons.forEach(button => {
//     button.addEventListener("click",event => {
//         if(event.target.classList.contains("disabled")){
//             event.target.textContent += "🤬";
//         }else{
//             event.target.classList.replace("enabled","disabled");
//         }
//     });
// });

// callback hell =Situation in javascript where callbacks are nested within other callbacks to the degree where the code is difficult to read. Old pattern to handle asynchronous functions. Use Promises + async/await to avoid callback hell

//asynchronous function
// function task1(callback){

//     setTimeout(()=>{
//         console.log("Task 1 complete");
//         callback();
//     }, 2000);
// }

// function task2(callback){
//     setTimeout(()=>{
//         console.log("Task 2 complete");
//         callback();
//     }, 1000);
// }

// function task3(callback){
//     setTimeout(() => {
//         console.log("Task 3 complete");
//         callback();
//     }, 3000);
// }

// function task4(callback){
//     setTimeout(() => {
//         console.log("Task 4 complete");
//         callback();
//     }, 1500);
// }

// task1(()=>{
//     task2(()=>{
//         task3(()=>{
//             task4(()=>{
//                 console.log("All tasks are complete");
//             });
//         });
//     });
// });

//Promise = An object that manages asynchroonus operations. Wrap a promise object around {asynchronous code} "I promise to return a value" Pending -> Resolved or Rejected 
// new promise((resolve,reject)=>{asynchronous code})

//DO THESE CHORES IN ORDER

//1. WALK THE DOG
//2. CLEAN THE KITCHEN
//3. TAKE OUT THE TRASH


// function walkDog(){

//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {

//             const dogWalked = true;
//             if(dogWalked){
//                 resolve("You walk the dog 🦮");
//             }
//             else{
//                 reject(" you didn't walk the dog");
//             }
//         }, 1500);
//     });
// };

// function cleanKitchen(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {

//             const kitchenClean = true;
//             if(kitchenClean){
//                 resolve("Clean the kitchen 🪄");
//             }else{
//                 reject("You didn't clean the kitchen");
//             }
//     }, 2500);
//     });
// };

// function takeOutTrash(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             const trashTakenOut = false;
//             if(trashTakenOut){
//                 resolve("You take out the trash ♻️");
//             }else{
//                 reject("You didn't take out the trash");
//             }
//     }, 500);
//     })
// };

// walkDog().then(value => {console.log(value); return cleanKitchen()})
//         .then(value => {console.log(value); return takeOutTrash()})
//         .then(value => {console.log(value); console.log("You finished all the chores!")})
//         .catch(error => console.log(error));




//Async/Await = Async = makes a function return a promise 
// Await = makes an async function wait for a promise

// Allows you write asynchronous code in a synchronous manner Async doesn't have resolve or reject parameters Everything after Await is placed in an event queue

// function walkDog(){

//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {

//             const dogWalked = true;
//             if(dogWalked){
//                 resolve("You walk the dog 🦮");
//             }
//             else{
//                 reject(" you didn't walk the dog");
//             }
//         }, 1500);
//     });
// };

// function cleanKitchen(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {

//             const kitchenClean = true;
//             if(kitchenClean){
//                 resolve("Clean the kitchen 🪄");
//             }else{
//                 reject("You didn't clean the kitchen");
//             }
//     }, 2500);
//     });
// };

// function takeOutTrash(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             const trashTakenOut = false;
//             if(trashTakenOut){
//                 resolve("You take out the trash ♻️");
//             }else{
//                 reject("You didn't take out the trash");
//             }
//     }, 500);
//     })
// };

// async function doChores() {
//     try{
//     const walkDogResult = await walkDog();
//     console.log(walkDogResult);

//     const cleanKitchenResult = await cleanKitchen();
//     console.log(cleanKitchenResult);

//     const takeOutTrashResult = await takeOutTrash();
//     console.log(takeOutTrashResult);

//     console.log("You finished all the chores!");
//     }
//     catch(error){
//         console.error(error);
//     }
// }

// doChores();


// JSON = (javascript object notation) data-interchange format used for exchanging data between a server and a web application JSON files {key: value} or [value1,value2,value3] 
//JSON.stringify() = converts a JS object to a JSON string
//JSON.parse() = converts a JSON string to a JS object

// const names = ["Aniruddha","Aniket","Anirban","Animita"];
// const person = {
//     "name" : "Aniruddha" ,
//     "age" : 21 ,
//     "isEmployed" : true ,
//     "hobbies" : ["gaming","playing","coding"]
// };
// const people = [
//     {
//         "name" : "Aniruddha" ,
//         "age" : 21 ,
//         "isEmployed" : false
//     },
//     {
//         "name" : "Aniket" ,
//         "age" : 27 ,
//         "isEmployed" : true
//     },
//     {
//         "name" : "Anirban" ,
//         "age" : 20 ,
//         "isEmployed" : true
//     },
//     {
//         "name" : "Animita" ,
//         "age" : 26 ,
//         "isEmployed" : false
//     }
// ]

// // const jsonString = JSON.stringify(names);
// // const jsonString = JSON.stringify(person);
// // const jsonString = JSON.stringify(people);


// // console.log(jsonString);

// const jsonNames = `["Aniruddha","Aniket","Anirban","Animita"]`;
// const jsonPerson = `{
//     "name" : "Aniruddha" ,
//     "age" : 21 ,
//     "isEmployed" : true ,
//     "hobbies" : ["gaming","playing","coding"]
// }`;
// const jsonPeople = `[
//     {
//         "name" : "Aniruddha" ,
//         "age" : 21 ,
//         "isEmployed" : false
//     },
//     {
//         "name" : "Aniket" ,
//         "age" : 27 ,
//         "isEmployed" : true
//     },
//     {
//         "name" : "Anirban" ,
//         "age" : 20 ,
//         "isEmployed" : true
//     },
//     {
//         "name" : "Animita" ,
//         "age" : 26 ,
//         "isEmployed" : false
//     }
// ]`;

// // const parsedData = JSON.parse(jsonNames);
// // const parsedData = JSON.parse(jsonPerson);
// const parsedData = JSON.parse(jsonPeople);

// console.log(parsedData);



//fetching json files

// fetch("person.json")
//     .then(response => response.json())
//     .then(value => console.log(value))

// fetch("names.json")
//     .then(response => response.json())
//     .then(value => console.log(value))

// fetch("people.json")
//     .then(response => response.json())
//     .then(values => values.forEach(value => console.log(value.name)))
//     .catch(error => console.error(error));


//fetch = function used for making http requests to fetch resources.
//        (JSON style data, images,files)
//        simplifies asynchronous data fetching in javascript and used for interacting with APIs to retrieve and send data asynchronously over the web.
// fetch(url,{options})

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => response.json())
//     .then(data => console.log(data.name))
//     .catch(error => console.error(error));


// fetch("https://pokeapi.co/api/v2/pokemon/pikachu/spongebob")
//     .then(response => {

//         if(!response.ok){
//             throw new Error("couldn't fetch resource");
//         }

//         return response.json();
//     })
//     .then(data => console.log(data.name))
//     .catch(error => console.error(error));

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => {

//         if(!response.ok){
//             throw new Error("couldn't fetch resource");
//         }

//         return response.json();
//     })
//     .then(data => console.log(data.name))
//     .catch(error => console.error(error));



// fetchData();

// async function fetchData() {
//     try{
//         const response = await fetch("https://pokeapi.co/api/v2/pokemon/abra");

//         if(!response.ok){
//             throw new Error("Couldn't fetch resource");
//         }

//         const data = await response.json();
//         console.log(data);
//     }
//     catch(error){
//         console.error(error);
//     }
// }