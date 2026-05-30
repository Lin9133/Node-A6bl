/**
 * Модуль 5: Функции (declaration, expression, arrow)
 *
 * Задание: Создайте три функции разными способами:
 * - double (Function Declaration) — удваивает число
 * - triple (Function Expression) — утраивает число
 * - square (Arrow Function) — возводит в квадрат
 */

// Function Declaration — double
function double(n) {
    return n = n * 2;
}

// Function Expression — triple
const triple = function(n) {
    return n = 3 * n;
};

// Arrow Function — square
const square = (n) => n**2;

module.exports = { double, triple, square };
