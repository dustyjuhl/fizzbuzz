for (let i=1; i <= 100; i++) {
    //We check 15 first as all numbers divisible by 3 & 5 would divide 15 and an if condition breaks once the output is true.
    if (i % 15 == 0) console.log("FizzBuzz")
    else if (i % 3 == 0) console.log("Fizz")
    else if (i % 5 == 0) console.log("Buzz")
    else console.log(i);
}

