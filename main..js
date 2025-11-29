

// task no 1
function removeDuplicates(arr) {
    let uniqueArr = [];
    for (let num of arr) {
        if (!uniqueArr.includes(num)) {
            uniqueArr.push(num);
        }
    }
    return uniqueArr;
}
let array2 = [10, 32,444,74,64,2, 2, 3, 4, 4, 5,5,1,2,3,4,5];
document.writeln(`
<div class="card text-center mt-5  bg-success">
 
  <div class="card-body">
    <h5 class="card-title">Array without duplicates</h5>
    <p class="card-text"> result=   ${ removeDuplicates(array2)}</p>
  </div>
</div>
`)


// tast no 2

function countEven(arr) {
    let count = 0;
    for (let num of arr) {
        if (num % 2 === 0) {
            count++;
        }
    }
    return count;
}
let array1 = [1, 2, 3, 4,10,66,45,63, 5, 6, 7, 8];
document.writeln(`
<div class="card text-center mt-5  bg-info">
 
  <div class="card-body">
    <h5 class="card-title">How many Even numbers</h5>
    <p class="card-text"> result=   ${ countEven(array1)}</p>
  </div>
</div>
`)
// task no 3
function countFiveStars(ratings) {
    let count = 0;
    for (let r of ratings) {
        if (r === 5) count++;
    }
    return count;
}
let ratings = [5, 4, 5,2,5,8,6,1,3,4,5,61,2,3,3,4,5,5, 3, 5, 4, 2];
document.writeln(`
 <div class="card text-center mt-5 bg-primary" >
   <div class="card-body">

     <h5 class="card-title">5-star ratings </h5>
    <p class="card-text"> result=   ${ countFiveStars(ratings)}</p>
   </div>
 </div>




  <h3 align="center" >Name; Abdullah siddiqui</h3>
    <h3 align="center">Roll no;  405981</h3>
`)