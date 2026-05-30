/**
 * getUnique — возвращает массив уникальных элементов
 *
 * @param {Array} arr - исходный массив
 * @returns {Array} массив без дубликатов
 */
function getUnique(arr) {
    const unique = new Set(arr)
    console.log(unique)

    const uniqueArr = [...unique]
    return uniqueArr;
    // Ваш код здесь
}

/**
 * countItems — подсчитывает количество каждого элемента
 *
 * @param {Array} arr - исходный массив
 * @returns {Map} Map, где ключ — элемент, значение — количество
 */
function countItems(arr) {
    const counts = new Map(); // ✅ Создаём новую Map

    for (const item of arr) {

        counts.set(item, (counts.get(item) || 0) + 1);
    }
    return counts;// Ваш код здесь
}

module.exports = { getUnique, countItems };