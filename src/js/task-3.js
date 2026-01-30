// Створити скрипт який поверне суму всіх чисел в масиві.
const numbersArray = [5, 9, 63, 8, 45, 39, 21];
let sum = 0;
for (const number of numbersArray) {
  sum += number;
}
console.log(sum);
