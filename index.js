let title = "Akjol"

// console.log(title[0]);
// console.log(title[1]);
// console.log(title[2]);
// console.log(title[3]);
// console.log(title[4]);

//   start      check     step
// for(let i = 0; i <= 4; i++) {
//     console.log(title[i]); 
// }


// let a =4

// a += 5
// a++;

// console.log(a);

// for(let i = 0; i < 7;  i++) {
//     if(i == 5 ) continue;
//     console.log(i);
// }

// let number = [2,3,6,9,5,12,27,16,22,19,23,30,21]  

// console.log(number.length);


// for(let i = 0; i < number.length; i++ ) {
//     console.log(i);
//     if( number[i] % 2 == 1){
//         console.log(number[i]);
//     }
    
// }

// let arr = ["alma", "banan", "juzum"] 

// for(let i = 0; i < arr.length; i++) {
//     if(arr[i] == "juzum") continue;
//     console.log(arr[i]);
// }
   


for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0 && i !== 0) {
        console.log("Том и Жерри " + i);
    } else if (i % 3 === 0 && i !== 0) {
        console.log("Том " + i);
    } else if (i % 5 === 0 && i !== 0) {
        console.log("Жерри " + i);
    } else {
        console.log(i);
    }
}









let number = [2,3,6,9,5,12,27,16,22,19,23,30,21,46,47,48,49,51,52,54,55,56,57,59,98,99,66,87,43,]
console.log(number);

let a1 = []

let b1 = []

for (let a = 0; a < number.length; a++ ) {
    if (number[a] % 2 == 0 ) {
       a1.push(number[a]) 
        
     } 
}
console.log(a1);

for (let b = 0; b < number.length; b++ ) {
    if (number[b] % 2 == 1 ) {
        b1.push(number[b])
     } 
}
console.log(b1);





   


   
    
    








