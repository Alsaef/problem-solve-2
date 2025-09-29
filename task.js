//problem 1
function checkType(value) {
  if (typeof value === "string") {
    return "String";
  } else if (typeof value === "number") {
   return "Number";
  } else if (typeof value === "boolean") {
   return"Boolean";
  } else {
   return "Other type";
  }
}



console.log(checkType([1,2,3,4,5]));

// problem 2

function checkEvenOdd(num) {
    if (num%2===0) {
        return "Even";
    }else{
        return "Odd";
    }
}

console.log(checkEvenOdd(4));

// problem 3

for (let i = 1; i <= 10; i++) {
    console.log(i);
    
}


// problem 4

let i=1
let sum=0

while (i<=5) {
    sum+=i
    i++
}

console.log("Sum:", sum);

// problem 5

const fruits = ["apple", "banana", "cherry"];

fruits.forEach(fruit => {
  console.log(fruit);
});


// problem 6

function countPassFail(scores) {

    let result={pass:0,fail:0}

    
    
    scores.forEach(score=>{
       if (score>=60) {
         result.pass++
       }else{
        result.fail++
       }
    })

    return result;
}

console.log(countPassFail([40,50,60,70]));

