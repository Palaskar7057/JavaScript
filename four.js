//Array in lecure

// let marks=[1,2,3,4];

// let arr =new Array();


//---------------
//array is update the vlaue 

// let arr =[1,2,3,4,5];
// arr[2]=12;

//------------------------
//Array method: push,pop,shift,unshift,splice,slice,
//reverse,sort,map,filter,reduce,find,some,every(intro level)
//Destructuring,spread perator

//---------------------------------
//push();  is the method
// let arr=[1,2,3,4,5,6];
// arr.push(2000);
//arr.pop();    //last the remove element is 6 
// arr.shift();    //first value will be remove is 1
// arr.unshift(0);     //add the starting the element is 0
// arr.splice(2,1);        //value will be remove in 2 is index and 1 is the value
// let newarr=arr.slice(0,3);      //remove the 0 to 3 element is use   main arr asetice
// arr.reverse();


// let sr=arr.sort(function(a,b){
//     return a-b;    //acendin order
//     // return b-a     //discending order
// });

//-------------------------------------------------



// let arr=[1,2,3,4,5,6];
// arr.forEach(function(val){
// console.log(val+5);



// });
//-------------------------------
//map srf tab youse karna hai jab aapko ek naya array 
//banana hai pichhle array ke data ke basic par

//map dikhte hi saath man mein ek balnk array bana liya karo

// let arr=[1,2,3,4];
// let n=arr.map(function(val){
//     return 12;
// })

//jab bhi aapko aisa koi case dikh jaaye jaha par ek array
//se naya array benega and wo naya array kuchh values ko rakhegs tab map legega
//--------------------------------------


// let arr=[1,2,3,4,5,6];
//  let newarr=arr.filter(function(val){
//     if(val>4) return true;
// })
//------------------------------------------------

// let arr=[1,2,3,4,5,6];

// let ans=arr.reduce(function(accumulator,val){
// return accumulator +val;



// },0);
//--------------------------------------

// let arr=[{id:1,val:1},
// {id:2,key:2},
// {id:3,key:1},

// ];

// let va=arr.find(function(val){
//     return val.key===1;
// });

// ---------------------------------------
//sum
// let arr=[10,20,30];

// let anu=arr.some(function(val){
//     return val>85;
// });
// --------------------------------

// let arr=[10,20,30];
// let eve=arr.every(function (val){
//     return val>5;
// });



// let arr1=[10,20,30];
// let a=arr1.every(function(val){
//     return val>20;
// });



//---------------------------------



// let arr=[1,2,3,4,5];
// let [a,b,c,d]=arr;              //find the value in array  name(D sturaring)

//--------------------------------

//spreade operator   [...arr]

// let arr=[1,2,3,4,5,6];
// let arr2=[...arr];

//-----------------------------------------------
//QUSTION IN ARRAY

//create an array with 3 fruits and print the second fruit.
// let fruit=["apple","gurava","banana"];
// fruit[1];

// -----------------------

// add "mongo " at the end and "pineapple" at the beginning of the array:


// let fruits=["apple","Banana"];
// fruits.push("mango");    // add the in last index
// fruits.unshift("pineapple");    // add the in frist index


//--------------------------------

//replace "Banana" with "kiwi" in the array above.


// let fruit=["apple","Banana"];
// fruit.pop();             //remove the last index
// fruit.push("kiwi");        //add the last index



//------------------------------------


//push the add element in last index
//unshift addd the element in frist index


//---------------------------------------------

//remove the last item from this array using a method

// let number=[1,2,3,4,5];
// number.pop();      //remove the last index pop method


// --------------------------

//insert "red" and "blue" at index 1 in this array;

// let colors=["green","yellow"];

// colors.splice(1,0,"red","blue");    //this method is very use full (index vice remove the element and index vice add the element);
// -------------------------------------------


//Extract only the middle 3 elements from this array
// let item=[1,2,3,4,5,6];
// let newarry=item.slice(1,4);   //remove the elements
// console.log(newarry); 


//---------------------------------------------------

//sort this array alphabetically and then reverse it;
// let names=["zara","arjun0","mira","bhavya"];
// names.sort().reverse();

//--------------------------------------------
//Use .map() to squre each number
// let arr=[1,2,3,4];
// let b=arr.map(function(val){
//     return val*val;
// });


//------------------------------------------------

//Use .filter() to keep numbers greater then 10;
// let arr=[5,12,8,20,3];
// let c=arr.filter((val)=>{           
//     return  val>10;
// })

//-------------------------------------
//use .reduce() to find the sum of this array:
// let arr=[10,20,30];
// let b=arr.reduce(function(acc,val){
// return acc+val;
// },0);
//---------------------------

//use .find() to get the frist number less than 10;
// let arr=[12,15,3,8,20];
// let ans=arr.find(function(val){
//     return val<10;
// });


//---------------------------------------

//Use .some() to check if any student has scored below 35
// let arr=[45,60,28,90];
// let ans=arr.some(function(val){

//     return val<35;
// });

//------------------------------
//use .every() to check if all numbers are even



// let arr=[2,4,6,8,10];
// let ans=arr.every(function(val){
//     return val%2==0;
// });


//--------------------------
//Destructure this array ot  get firstName and lastName
// let fullName=["harsh","sharma"];
// let [firstName,lastName]=fullName;


//---------------------------------------

//marge two  arrays using spread operator
// let a=[1,2];
// let b=[2,3];
// let c=[...a,...b];    //they have use the (...) atchig the relation forexmple[1,2,2,3]

//------------------------------------------

// add "india" to the start of this array using spread;

let contries=["usa","uk"];
contries=["india",...contries];



