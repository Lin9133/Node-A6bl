/**
 * Модуль 25: POST-запросы и тело запроса
 *
 * Задание: Чтение body и CRUD API для пользователей.
 */

const http = require('http');

/**
 * getBody — читает и парсит JSON из запроса
 *
 * @param {http.IncomingMessage} req - объект запроса
 * @returns {Promise<any>} - распарсенный JSON
 */
function getBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const parsed = JSON.parse(body);
                resolve(parsed);
            } catch (error) {
                reject(new Error('Invalid JSON'));
            }
        });

        req.on('error', reject);
    });
    // Ваш код здесь
}

/**
 * createServer — создаёт HTTP-сервер с CRUD API
 *
 * Эндпоинты:
 * - GET /api/users — список пользователей
 * - POST /api/users — создать (body: { name }) → 201
 * - DELETE /api/users/:id — удалить → 204 или 404
 * - Остальное → 404
 *
 * @returns {http.Server}
 */
function createServer() {
    // Данные хранятся в замыкании
    const users = [];
    let nextId = 1;

    return http.createServer(async (req, res) => {

        res.setHeader('Content-Type', 'application/json');


        if (req.method === 'GET' && req.url === '/api/users') {
            res.end(JSON.stringify(users));
            return;
        }

        // созд нового пользователя
        if (req.method === 'POST' && req.url === '/api/users') {
            try {
                const { name } = await getBody(req);
                const newUser = { id: nextId++, name };
                users.push(newUser);

                res.statusCode = 201;  // Created
                res.end(JSON.stringify(newUser));
            } catch (error) {
                res.statusCode = 400;  // Bad Request
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
            return;
        }

        //  удалить пользователя
        if (req.method === 'DELETE' && req.url.startsWith('/api/users/')) {
            // ID из URL: /api/users/123 → 123
            const id = parseInt(req.url.split('/')[3], 10);
            const index = users.findIndex(user => user.id === id);

            if (index !== -1) {
                users.splice(index, 1);  // Удаляем из массива
                res.statusCode = 204;    // No Content
                res.end();               // Пустой ответ
            } else {
                res.statusCode = 404;
                res.end(JSON.stringify({ error: 'User not found' }));
            }
            return;
        }


        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Not found' }));
    });
    // Ваш код здесь
}

module.exports = { getBody, createServer };