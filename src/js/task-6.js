// Створити масив з 10-ти чисел. Знайти та вивести на екран максимальне значення з масиву.
const numbers = [27, 4, 64, 13, 56, 2, 71, 38, 93, 33];
let largestNumber = numbers[0];
for (const number of numbers) {
  if (largestNumber < number) {
    largestNumber = number;
  }
}
console.log(largestNumber);
