/**
 * Модуль 27: TODO-приложение — Backend
 *
 * Задание: Создайте сервер с TODO API.
 */

const http = require('http');

/**
 * getBody — читает JSON из запроса
 */
function getBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (e) {
                reject(e);
            }
        });
    });
}

/**
 * createServer — создаёт HTTP-сервер с TODO API
 *
 * @returns {http.Server}
 */
function createServer() {
    const todos = [];
    let nextId = 1;

    return http.createServer(async (req, res) => {
        // CORS-заголовки для всех ответов
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        // Preflight-запрос
        if (req.method === 'OPTIONS') {
            res.statusCode = 204;
            res.end();
            return;
        }

        res.setHeader('Content-Type', 'application/json');

        // GET /api/todos — список задач
        if (req.method === 'GET' && req.url === '/api/todos') {
            res.end(JSON.stringify(todos));
            return;
        }

        // POST /api/todos — создать задачу
        if (req.method === 'POST' && req.url === '/api/todos') {
            try {
                const { title } = await getBody(req);
                const newTodo = { id: nextId++, title, completed: false };
                todos.push(newTodo);

                res.statusCode = 201;
                res.end(JSON.stringify(newTodo));
            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
            return;
        }


        if (req.method === 'PATCH' && req.url.startsWith('/api/todos/')) {
            const id = parseInt(req.url.split('/')[3], 10);
            const todo = todos.find(t => t.id === id);

            if (todo) {
                todo.completed = !todo.completed;
                res.end(JSON.stringify(todo));
            } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'Not found' }));
            }
            return;
        }


        if (req.method === 'DELETE' && req.url.startsWith('/api/todos/')) {
            const id = parseInt(req.url.split('/')[3], 10);
            const index = todos.findIndex(t => t.id === id);

            if (index !== -1) {
                todos.splice(index, 1);
                res.statusCode = 204;
                res.end();
            } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'Not found' }));
            }
            return;
        }

        // 404 для остальных путей
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Not found' }));
    });
}

module.exports = { createServer, getBody };