//Function

//what why how
//what function
//agar ode likh diya to wo tureant chal jaata hai

// function dance(){
// console.log("dance");
// console.log("dance");
// console.log("dance");
// }
// dance();
// dance();

// function lolo(){
// console.log("Happy new year");
// }

//Function create the type
// function ganesh(){
//     console.log("my name is ganesh");
//}

// let one=function(){
//     console.log("ganesh")
// };

// one();

// let tow=function(){
//     //function exprestion
//     console.log("ganesh");
// };


//fat arrow function

// let three=()=>{
//     console.log("sham");
// };
// three();

//-----------------------------------
// function abcd(){
// function deleclration
// }


// let ab=function(){
// function expretion

// }

// let one=()=>{
// function arrow function
// }


// function dance(one){
//     console.log(`${one} naach raha hai `);
// }

// dance("ghoda");
// dance("lion");
// dance("tiger");

//function parameter
// function add(v1,v2){
//     console.log(v1 +v2);
// }

// add(1,2);

//function default parameter 

// function add(v1=1,v2=0){
//   console.log(v1 +v2);
// }

// add();

// //output :1 undifine

//------------------------------------

// function add(...val){
//     console.log(val);

// }

// add(1,2,3,4,5,6,7);

//jab arguments kai saare ho to humein utne hi parameter banaane padege,issey bachne ke liye ,hum rest ka use karte hai
// ... agar ... function ke paraeter space mein lage to wo rest operator hai

// function abcd(a,b ,... val){
//     console.log(a,b,caches,val);

// }
// abcd(2,3,3,4,4,44,55,44);

//-----------------------------------

//return keyword
//return jha se aai hai vahi dal dungi

// function abcd(){
//     return 12;
// }

// let val=abcd();;
// console.log(val);


// function one(v){

//     return 12 +v;
// };

// let val=one(23);
// console.log(val);


//---------------------------------
//first class fncs -> functions ko values ki tarah treat
// kar sakte hai

// function abcd(val){
//     val();
// }
// abcd(function(){
//     console.log("ganesh");
// })


//--------------------------------------------

//hof wo function hota hai jo ki return kare function ya fir accespt kare ek function apne parameter main
//abcd hier order function
//  function abcd(){
//     return function(){
//         console.log("ganesh");
//     };
//  }

//  abcd()();
//------------------------------------------------
//pure vs impure functions
//  aisa function jo ki baaaher ki value ko naa badle wo hai pure funtion

// aisa function jo baahar ki value ko badal de wo hai impure function

// let a=12;
//  function abcd(){     //pure function
//     console.log("sham");
//  }

//  function hai(){   //impure function
//     a++;
//  }




//----------------------------------

//-------------interviw qutions---------------

//closures -> ek funtion jo return kare ek aur function aur
//return hone waale funtion humesha youse karega parent function
// ka koi vaiable

// function abd(){
//     return function(){
//         console.log(a);
//     }
// }


//---------------------------

//legacy function

// function abcd(){
//     let a=12;
//     function defg(){
//         let b=13;
//         function ghij(){
//             let c=12;
//         }
//     }
// }

//--------------------------------------------
//efic function imidiate invoke  

// (function (){
//   console.log("my name is ganesh");
// })();

//------------------------------------------
//hoisting function

//  abcd();
// function abcd(){

//     console.log("gnaesh");
// }


//-----------------------------------------
//QUTION IN FUNCTION
//----------------------------------------


// Q 1: what is difference between function eclaration and expression in terms of hoisting 

// abcd();

// function abcd(){
//     console.log("new name");
// };


// abcd();   ---//not run the function

// let a =function (){


// }
//---------------------------


// function outer(){
//     let count =0;
//     return function(){
//         count ++;
//         console.log(count);
//     }
// }
// const counter=outer();
// counter();
// counter();


//-------------------------------------------

//Q what is the use of IIFE ? name one real-world use case.



// let shery = (function () {
//     let score = 0;

//     return {
//         getScore: function () {
//             console.log(score);
//             return score; // optional, so you can use it programmatically
//         },
//         setScore: function (val) {
//             score = val;
//         }
//     };
// })();

// Usage
// shery.getScore();   // logs 0
// shery.setScore(10); // updates score
// shery.getScore();   // logs 10
//------------------------------------------


//write a BMI calculator


// function bmi(weight,height){
//     return weight/(height * height);
// }

// console.log(bmi(69,1.7).toFixed(2));



//------------------------------------
// function discountCalulator(discount){
//     return function(price){ 
//         return price -price * (discount/100);
//     };
// }

// let discounter=discountCalulator(10);
// console.log(discounter(200));
// let twenty=discountCalulator(10);
// console.log(twenty(1200));

//-------------------------------------------


// function counter(){
//     let count=0;
//     return function(){
//         count++;
//         return count;
//     };
// }

// let c =counter();
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());


//-------------------------------------------


// function double(val){
//     return val*2;
// }

// console.log(double(5));

//------------------------------------------------------


// (function(){
//     const password="secret password ";
//     console.log(password);
// })();
// console.log(password);
//---------------------------------------------
//  let a=()=>({
//     name :"ganesh",
//     city:"nagpur",

//  });

