function checkPrime(num){
 if(num < 2) return false;
 for(let i = 2; i * i  <= num; i++){
    if(num % i == 0) return false;
 }
    return true;
}


function fooBar(nums) {
  let arr = [];
  for (let i = nums; i >= 1; i--) {
    if (!checkPrime(i)) {
      if (i % 3 == 0) {
        arr.push("Foo")
      } else if (i % 5 == 0) {
        arr.push("Bar");
      } else if (i % 3 == 0 && i % 5 == 0) {
        arr.push("FooBar")
      } else {
        arr.push(i)
      }
    }
    // console.log(arr);
    // console.log(i)
  }
  console.log(arr)
}


fooBar(100);
