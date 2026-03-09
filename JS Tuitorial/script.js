//1.way to print in js
// console.log("Hello world");
// alert("me");
// document.write("this is document write");


// 2. js console API
// console.log("hello world",4+6,"Another log");
// console.warn("this is warning");
// console.error("this ia an error");

//3.js variables => containers to store data values
// var num= 2;
// var num1=3;

//4.data types in js
//numbers
// var num= 2;
// var num1=3;
//string
// var str1 = "this is a string";
// var str2 = 'this is also a string';

//objects
// var marks={
//     ravi:34,
//     subham:78,
//     harry : 99.997
// }

//booleans
// var a = true;
// var b= false;

//undefined 
// var und;
// var und = undefined;

//null
// var n = null;

//arrays
// var arrays=[1,2,3,4,5];
// var arr=[1,2,"bublu",4,5];

// console.log(marks);
// console.log(str2);
// console.log(str1+str2);
// console.log(a,b);
// console.log(und);
// console.log(n);
// console.log(arrays);
// console.log(arr);
// console.log(arr[2]);

// at a very high level there are two types of data types in js
// 1.primitive datatypes: undefined,null,number,string,boolean,symbol 
// 2.reference datatypes:arrays and objects

//operators in js
//arithmetic operators
// var x=89;
// var y = 67;
// console.log("The value of x+y is :",x+y);
// console.log("the value of x*y is ",x*y);
// console.log("the value of x/y is ",x/y);
// console.log("the value of x-y is ",x-y);

// assignment operator
// var c= 5;
// var d= c;
// console.log(d);
// c+=2;
// console.log(c);
// console.log(d);

//relative operator or comparision operator
// var m = 34;
// var n = 35;
// console.log(m==n);
// console.log(m>n);
// console.log(m>=n);
// console.log(m<n);
// console.log(m<=n);
// console.log(m != n);

//logical operators
//logical and
// console.log(true && true);
// console.log(true && false);
// console.log(false && true);
// console.log(false && false);

//logical or
// console.log(true || true);
// console.log(true || false);
// console.log(false||true);
// console.log(false|| false);

//logical not
// console.log(!false);
// console.log(!true);

//functions in js
//DRY -> do not repeat yourself
// function avg(a,b){
//     var c= (a+b)/2;
//     return c;
// }
// d=avg(4,6);
// console.log(d);

//conditionals in js

// var age=23;
// if(age>=18){
//     console.log('you can vote');
// }else{
//     console.log("you can't vote ");
// }

//if-else ladder
// var age = 20;
// if(age>32){
//     console.log("you are nit a kid");
// }
// else if(age>26){
//     console.log("bacche nahi rahe");
// }
// else if(age>22){
//     console.log("Yes bacche nahi rahe");
// }
// else if(age>18){
//     console.log("18 bacche nahi rahe");
// }
// else{
//     console.log("Bacche rahe");
// }
// console.log("End of ladder");

//function
// var age=4;
// function vote(age){
//     if(age>=18){
//         console.log("can vote");
//     }else {
//         console.log("cannot vote");
//     }
// }
// c=vote(67)

//loop
// var arr =[1,2,3,4,5,6,7];
// console.log(arr);
// for(var i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// var arr =[1,2,3,4,5,6,7];
// arr.forEach(function(element){
//     console.log(element);
// })

// let arr =[1,2,3,4,5,6,7];
// let j=0;
// while(j<arr.length){
//     console.log(arr[j]);
//     j++;
// }

// let arr =[1,2,3,4,5,6,7];
// let j=0;
// do{
//     console.log(arr[j]);
//     j++;
// }while(j<arr.length)

//break
// var arr =[1,2,3,4,5,6,7];
// console.log(arr);
// for(var i=0;i<arr.length;i++){
//     if(i==2){
//         break;
//     }
//     console.log(arr[i]);
// }

//contine
// var arr =[1,2,3,4,5,6,7];
// console.log(arr);
// for(var i=0;i<arr.length;i++){
//     if(i==2){
//         continue;
//     }
//     console.log(arr[i]);
// }

//array methods
// let myArr=["fan","camera",34,null,true];

// console.log(myArr.length);

// myArr.pop(); // delete the last element
// console.log(myArr);

// myArr.push("harry"); // add the element in the last index
// console.log(myArr);

// myArr.shift(); //delete the element of the first index
// console.log(myArr);

//myArr.unshift("harry"); //add element to the first index of the array
// console.log(myArr);

// const newLen = myArr.unshift("harry");
// console.log(newLen);
// console.log(myArr);

// myArr.toString() // convert into string
// myArr.sort() // sort array according to alphabetic order

//string method in js
// let str= "harry is a good good boy harry"
// console.log(str.length);
// console.log(str.indexOf("good")); //return 1st index
// console.log(str.lastIndexOf("good")); // return the last index
// console.log(str.slice(1,3));
// console.log(str.slice(1,7)); // 1 to 6 index
// d=str.replace("harry","rohan");//only replace first occarence
// d=d.replace("good","bad");
// console.log(d,str);

//date methods
// myDates = new Date(); // new keyword use to create new date
// console.log(myDates);
// console.log(myDates.getTime());// time gives in second
// console.log(myDates.getFullYear());
// console.log(myDates.getDay()); //s m t w t f s
// console.log(myDates.getHours());
// console.log(myDates.getMinutes());

//DOM manipulation
// let elem=document.getElementById('click');
// console.log(elem);
// let elemClass = document.getElementsByClassName("container");
// console.log(elemClass);
// // elemClass[0].style.background = "yellow";
// elemClass[0].classList.add("bg-primary");
// elemClass[0].classList.add("text-success");
// elemClass[0].classList.remove("text-success");
// console.log(elemClass[0].innerHTML);
// console.log(elem.innerText);
// console.log(elemClass[0].innerHTML);
// console.log(elemClass[0].innerText);
// tn= document.getElementsByTagName('div');
// console.log(tn);
// createdElement =document.createElement('p');
// createdElement.innerText="this is a created paragraph";
// tn[0].appendChild(createdElement);
// createdElement2 = document.createElement('b');
// createdElement2.innerText="this is a bold paragraph";
// tn[0].replaceChild(createdElement2,createdElement);
// removeChild(element);-----> removes an elements
// document.URL
// document.links
// document.scripts
// document.images
// document.title
// document.links
// document.forms
// document.domain  etc
// sel=document.querySelector('.container'); //return only one element
// console.log(sel)
// sel1= document.querySelectorAll('.container');
// console.log(sel1)

//events in js
// function clicked(){
//     console.log("Button was clicked");
// }
// window.onload=function(){
//     console.log("the window is loaded")
// }
// firstContainer.addEventListener('click',function(){
//     console.log("click hua");
// })
// firstContainer.addEventListener('mouseover',function(){
//     console.log("hover happen/mouse on container");
// })
// firstContainer.addEventListener('mouseout',function(){
//     console.log("mouse out on container");
// }) 
// firstContainer.addEventListener('mouseup',function(){
//     console.log("mouse up when clicked on container");
// }) 
// firstContainer.addEventListener('mousedown',function(){
//     console.log("mouse down when clicked on container"); // time when pressed click on mouse
// }) 

// firstContainer.addEventListener('click',function(){
//     document.querySelectorAll(".container")[1].innerHTML="<b>we have clicked</b>"//click on first container and change the innehtml of the second container
// })

// let previous = document.querySelectorAll('.container')[1].innerHTML;

// firstContainer.addEventListener('mouseup',function(){
//     document.querySelectorAll('.container')[1].innerHTML=previous;
// })
//  firstContainer.addEventListener('mousedown',function(){
//     document.querySelectorAll('.container')[1].innerHTML="<b>we have a new bold paragraph</b>"
// }) 

//arrow function
// function sum(a,b){
//     return a+b;
// }
//or
// sum=(a,b)=>{
//     return a+b; // arrow function
// } 

//setTimeOut
// logkaro=()=>{
//     document.querySelectorAll('.container')[1].innerHTML="<b>set interval fired</b>"
// }
// setTimeout(logkaro,2000);

//setInterval
// logkaro=()=>{
//     document.querySelectorAll('.container')[1].innerHTML="<b>set interval fired</b>";
//     console.log("I am your log");
// }
// clr = setInterval(logkaro,7000);
//clr = setInterval(logKaro,2000);
//use clearInterval(clr)/ clearTimeOut(clr) to cancel SetInterval/SetTimeOut

//local storage in js
// localStorage.setItem('name','harry')
// localStorage
// localStorage.getItem('name');
//localStorage.removeItem('name')
//localStorage.clear();

//json
//obj={hame:"harry",length:1,a:{this:"that"}};//JSON standard requires double quotes not single quotes
// obj={hame:"harry",length:1,a:{this:"tha't"}};
// jso = JSON.stringify(obj);
// console.log(jso);
// parsed = JSON.parse(`{"hame":"harry","length":1,"a":{"this":"that"}}`)
// console.log(parsed);

//templete literals -  Backticks
// a=34;
// console.log(`this is my ${a}`)  