// Question 3 - Mirror Corridor

function isPalindrome(n) {
  let s = String(n);
  return s === s.split('').reverse().join('');
}

let N = Number(prompt("Enter N:"));
let K = Number(prompt("Enter K:"));

let result = -1;
for (let X = 0; X <= 100000; X++) {
  if (isPalindrome(N + X) && (N + X) % K === 0) {
    result = X;
    break;
  }
}

alert(result);
