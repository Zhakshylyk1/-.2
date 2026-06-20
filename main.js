// 1. Самое большое из трех чисел
let a = Number(prompt("Введите первое число:"));
let b = Number(prompt("Введите второе число:"));
let c = Number(prompt("Введите третье число:"));

let max;
if (a >= b && a >= c) {
    max = a;
} else if (b >= a && b >= c) {
    max = b;
} else {
    max = c;
}
console.log("Самое большое число: " + max);  // было alert


// 2. Проверка возраста (18-60)
let age = Number(prompt("Введите ваш возраст:"));
let isValid;
if (age >= 18 && age <= 60) {
    isValid = true;
} else {
    isValid = false;
}
console.log(isValid);  // было alert


// 3. Вход в систему
const username = "admin";
const password = "12345";

let userLogin = prompt("Введите username:");
let userPass = prompt("Введите пароль:");

if (userLogin === username && userPass === password) {
    console.log("Вы успешно вошли в систему");  // было alert
} else {
    console.log("Некорректный username или пароль");  // было alert
}


// 4. Тест из 5 вопросов
const correct1 = "2";
const correct2 = "Париж";
const correct3 = "5";
const correct4 = "H2O";
const correct5 = "7";

let answers = 0;

let q1 = prompt("Вопрос 1: Сколько будет 1+1?");
if (q1 === correct1) answers++;

let q2 = prompt("Вопрос 2: Столица Франции?");
if (q2 === correct2) answers++;

let q3 = prompt("Вопрос 3: Сколько пальцев на руке?");
if (q3 === correct3) answers++;

let q4 = prompt("Вопрос 4: Формула воды?");
if (q4 === correct4) answers++;

let q5 = prompt("Вопрос 5: Сколько дней в неделе?");
if (q5 === correct5) answers++;

console.log("Правильных ответов: " + answers);  // было alert


// 5. Делится на 2 или на 7
let num = Number(prompt("Введите число:"));
if (num % 2 === 0 || num % 7 === 0) {
    console.log("Подходит");  // было alert
} else {
    console.log("Не подходит");  // было alert
}


// 6. Скидка 10%
let sum = Number(prompt("Введите сумму покупки:"));
if (sum > 5000) {
    let discount = sum * 0.9;
    console.log(discount);  // было alert
} else {
    console.log(sum);  // было alert
}


// 7. Проверка гласной
let letter = prompt("Введите букву:");
letter = letter.toLowerCase();
if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
    console.log(true);  // было alert
} else {
    console.log(false);  // было alert
}


// 8. Процент от числа
let number = Number(prompt("Введите число:"));
let percent = Number(prompt("Введите процент:"));
let result = (number * percent) / 100;
console.log(result);  // было alert