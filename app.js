// let b=0;
// for(let i=0;i<=100;i++){
//     b=b+i;
// }
// console.log(b);

// let gender="male";
// if(gender=="male"){
//     console.log("hello");
// }else{
//     console.log("khana bna");
// }
// console.log("this person is "+ gender);


 
// let arr=[23,2,45,79,4,3,56,21,334,90,77];
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//         console.log(arr[i]);
//     }
// }
// let big=arr[0];
// for(let i=1;i<arr.length;i++){
//     if(arr[i]>big){
//         big=arr[i];
//     }
// }
// console.log(big);


// let data=[{
//     firstname:"Manish Chauhan",
//     Gender:"male"
// },{
//     firstname:"Ram",
//     Gender:"male"
// },{
//     firstname:"max",
//     Gender:"female"
// }];
// for(let i=0;i<data.length;i++){
//     if(data[i]["gender"]=="male"){
//         console.log(data[i]["firstname"]);
//     }
// }

// let array=[43,76,5,4,3,2223];
// let array2=[];
// for(let i=array.length-1;i>=0;i--){
//     array2.push(array[i]);
// }
// console.log(array);
// console.log(array2);


// function sum(num1, num2,funtocall){
//     let result=num1+num2;
//     funtocall(result);
// }
// function displayResult(data){
//     console.log("Result of sum is:" + data);
// }

// function displayResultpassive(data){
//     console.log("sum's result is:" + data);
// }
// sum(3,4,displayResultpassive);

function newsettimeout(duration){
 return new Promise(function(resolve){
    setTimeout(resolve,duration);
 });
}

// newsettimeout(1000).then( function(){
//     console.log("1sec time out is done");
//     newsettimeout(2000).then( function(){
//         console.log("2sec time out is done");
//         newsettimeout(3000).then( function(){
//             console.log("3sec time out is done");
//             newsettimeout(4000).then( function(){
//                 console.log("4sec time out is done");
//                 newsettimeout(5000).then( function(){
//                     console.log("5sec time out is done");
//                     newsettimeout(6000).then( function(){
//                         console.log("6sec time out is done");
                        
//                     })
//                 })
//             })
//         })
//     })
// })

newsettimeout(1000).then( function(){
    console.log("1sec time out is done");
    return newsettimeout(1000);
}).then(function(){
    console.log("2sec time out is done");
    return newsettimeout(3000);
}).then(function(){
    console.log("3 sec log");
})

// 1. Takes a function as an argument
function applyToEach(items, operation) {
  return items.map(operation);
}

const double = (x) => x * 2;
console.log(applyToEach([1, 2, 3, 4], double)); // [2, 4, 6, 8]

// 2. Returns a new function
function createMultiplier(factor) {
  return (number) => number * factor;
}

const triple = createMultiplier(3);
console.log(triple(5)); // 15


sdvdzfxfcv
