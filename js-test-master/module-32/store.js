/**
 * Модуль 32: Финальный проект — Хранилище
 *
 * Задание: JSON-хранилище для заметок (как в модуле 28).
 */

const fs = require('fs');

/**
 * createStore — создаёт JSON-хранилище
 *
 * Хранилище отвечает только за базовые CRUD-операции:
 * getAll, add (с авто-id), update, remove.
 * Дополнительные поля (например, createdAt) добавляются на уровне сервера (server.js).
 *
 * @param {string} filepath - путь к JSON-файлу
 * @returns {Object} - { getAll, add, update, remove }
 */
function createStore(filepath) {
    let data = [];
    let nextId = 1;

    if (fs.existsSync(filepath)) {
        const raw = fs.readFileSync(filepath, 'utf-8');
        data = JSON.parse(raw);

        if (data.length > 0) {
            const maxId = Math.max(0, ...data.map(item => item.id));
            nextId = maxId + 1;
        }
    }

    function save() {
        const json = JSON.stringify(data, null, 2);
        fs.writeFileSync(filepath, json);
    }

    return {
        getAll() {
            return data;
        },

        getById(id) {
            const item = data.find(item => item.id === id);
            return item || null;
        },

        add(item) {
            const newItem = { id: nextId++, ...item };
            data.push(newItem);
            save();
            return newItem;
        },

        update(id, changes) {
            const item = data.find(item => item.id === id);
            if (!item) {
                return null;
            }
            Object.assign(item, changes);
            save();
            return item;
        },

        remove(id) {
            const index = data.findIndex(item => item.id === id);
            if (index === -1) {
                return false;
            }
            data.splice(index, 1);
            save();
            return true;
        }
    };
}

module.exports = { createStore };
