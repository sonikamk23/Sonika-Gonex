const largestOfThree = (a, b, c) => {
  if(a >= b && a >= c)
    {
    return a
  } 
  else if(b >= a && b >= c)
    {
    return b
  } 
  else
     {
    return c;
  }
}

// Example: largest of 4, 9, 2
console.log(largestOfThree(4, 9, 2)); // Output: 9
