//repeat karne ko loop kahte hai
//1 1 1 1 1 1 1 
//1 2 3 4 5 6 7

//kaha se jaana hat-->kaha tak jaana hsi-->kaise jaana hai
//for
//1-50 use

//kaha se jaana hai-->kab rukna hai -->kaise jaana hai
//while

//start
// while(end){
//     //code
//     change
// }
// let i=12;
// do{
//  console.log(i);
//  i++;
// }
// while(i<20);

// --------------------------------------

// for(let i=1;i<201;i++){
//     console.log(i);
//     if(i==32){
//         break;
//     }
// }


// for(let i=1;i<201;i++){
//     if(i===32){
//         continue;
//     }
//     console.log(i);
// }


// //Q1 print numbers from 1 to 10 using a for loop.
// for(let i=1;i<11;i++){
//     console.log(i);
// }


//Q2 print numbers from 10 1 using a while loop
// for(let i=10;i>1;i--){
//     console.log(i);
// }

// let start =10;
// while(start>0){
//     start--;
//     //code
//     console.log(start);
   
// }


//Q3  print the even number from 1 to 20 using a for loop
// for(let i=1;i<20;i++){
//   if(i%2===0){
// console.log(i);
//   }

// }

//Q4 print odd numbers frome 1 to 15 using a shile loop
// let i=1;
// while(i<15){
//     if(i%2==1){
//         console.log(i);
//     }
//     i++;
    
// }

//Q5 print the multipllication table of 5(i.e.,5)
// for(let i=1;i<10;i++){
//     console.log(`5*${i}=${5*i}`);
// }

//Q6 find the sum of numbers from 1 to 100 using a loop
// let sum=0;
// for(let i=1;i<101;i++){
  
//    sum=sum+i;
// }
// console.log(sum);

//q7 print all number is 1 to 50 that are divisible by3.
// for(let i=2;i<51;i++){
//     if(i%3===0){
//         console.log(i);
//     }
// }

//Q 8 ask the user for a number and print whether each
//number from 1 to that number is even or odd.
//e.g 1 is odd 2 is even--

// let val =prompt("given a number");
// for (let i=1;i<=val;i++){
//     if(i%2===0){
//         console.log(`${i} is even`);

//     }else{
//         console.log(`${i}is odd`);
//     }
// }

//Q9 count how many numbers between 1 to 100 are divisible by both 3 and 5.
// for(let i=1;i<101;i++){
//     if(i%3===0 &&i%5===0){
//         console.log(i);
//     }
// }

//--------------------------------------------
//Q1 stop at first multiple of 7
//write a loop from 1 to 100 that:
//prints each number 
//stops completely when it finds the first number divisible
//by 7

// for(let i=1;i<101;i++){

//     if(i%7===0){
//         break;
//     }
//     console.log(i);
// }


//Q2 skip multiples of 3;
//write a loop from 1 to 20 that;
//skips numbers divisible by 3
//prints all other
//use continue
//expected output
//1 2 4 5 7 8 10 11.......(no 3 6 9)

// for(let i=1;i<21;i++){
//     if(i%3===0)continue;
//     console.log(i);
// }


//q3 print first 5 odd numbers only
//wirte a  loop from 1 to 100 that
//prints only,5 odd numbers
//then stops the loop
//use bothe if,continue,and a counter + break
//expected output;
// 1 3 5 7 9
// let count=0;
// for(let i=1;i<1001;i++){
//     if(i%2===1){
//         count++;
//         console.log(i);
//     }
//     if(count===5) break;
// }


