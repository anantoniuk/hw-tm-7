// Створити масив із 5-ти рядків. Вивести на екран кожен рядокз масиву, який містить більше 5-ти символів.
const animals = ["dog", "cat", "elephant", "lion", "rabbit"];
for (const animal of animals) {
  if (animal.length > 5) {
    console.log(animal);
  }
}
