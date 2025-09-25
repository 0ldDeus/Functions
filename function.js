/*Задание №1*/
function greet(name) {
    console.log("Привет, " + name);
}

greet("мир!");

/*Задание №2*/

function sayHello(name = "Диас") {
    console.log("Привет, " + name);
}

sayHello("Мирас");
sayHello();

/*Задание №3*/


const sum = (a, b) => a + b;

console.log(sum(5, 1));

/*Задание №4*/

function isEven(num) {
    return num % 2 === 0;
}

let num1 = 2;
let num2 = 14;
let num3 = 7;

console.log(`num1 (${num1}) четное - true / нечетное - false`, isEven(num1)); // true
console.log(`num2 (${num2}) четное - true / нечетное - false`, isEven(num2)); // true
console.log(`num3 (${num3}) четное - true / нечетное - false`, isEven(num3)); // false

/*Задание №5*/

function max(a, b) {
    if (a > b) {
        return a;
    } else if (b > a) {
        return b;
    } else {
        return "Числа равны";
    }
}
console.log(max(5, 10));     // 10
console.log(max(20, 3));     // 20
console.log(max(7, 7));      // "Числа равны"

/*function max(a, b) {
  return a === b ? "Числа равны" : (a > b ? a : b);
}
console.log(max(5, 7)); 
*/

/*Задание №6*/

function getInitials(name, surname) {
    //Заметка для себя:
    /*name[0] и surname[0] берут первые буква, числа. Счет идет от 0. 0=1, 1=2 и т.д*/
    return name[0] + "." + surname[0] + ".";
}
console.log(getInitials("Алиса", "Боброва")); // А.Б.
console.log(getInitials("Иван", "Ромашка"));   // И.И.

/*Задание №7*/

function square(s) {
    return s * s;
}
console.log(square(5));

function cube(s) {
    return s * s * s;
}
console.log(cube(5));

function cube1(s) {
    return s * square(s);
}
console.log(cube1(5));

/*Дополнительное задание*/

function getFactorial(n) {
  return n === 0 ? 1 : n * getFactorial(n - 1);
}
console.log(getFactorial(5)); // 120

