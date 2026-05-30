/**
 * executeInOrder — выполняет три функции последовательно с задержками
 *
 * @param {Function} first - выполняется через 0 мс
 * @param {Function} second - выполняется через 100 мс
 * @param {Function} third - выполняется через 200 мс
 * @returns {Object} объект с методом cancel() для отмены таймеров
 */
function executeInOrder(first, second, third) {
    const timerIds = [];


    timerIds[0] = setTimeout(() => {
        first();
    }, 0);

    timerIds[1] = setTimeout(() => {
        second();
    }, 100);

    timerIds[2] = setTimeout(() => {
        third();
    }, 200);


    return {
        cancel() {
            for (const id of timerIds) {
                clearTimeout(id);
            }
        }
    };// Ваш код здесь
}

module.exports = { executeInOrder };