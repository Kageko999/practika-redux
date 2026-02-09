const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Настройка подключения к БД — укажите свои данные
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'tasks_db',
    password: '12345', // ИЗМЕНИТЕ на ваш пароль
    port: 5432,
});

// ============================================
// Задача 2.1: GET /tasks
// Назначение: Получить все задачи из базы данных
// ============================================
app.get('/tasks', async (req, res) => {
    try {
        // TODO: Выполнить SQL запрос для получения всех задач
        // Подсказки:
        // 1. Используйте pool.query() для выполнения SQL
        // 2. Запрос: SELECT * FROM tasks ORDER BY id
        // 3. Результат находится в result.rows
        // 4. Верните JSON: res.json(result.rows)
        const result = await pool.query('SELECT * FROM tasks ORDER BY id')
        res.json(result.rows)

        // Пример структуры:
        // const result = await pool.query('ваш SQL запрос');
        // res.json(result.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Внутренняя ошибка сервера' })
        // TODO: Вернуть ошибку с статусом 500
        // res.status(500).json({ error: 'Внутренняя ошибка сервера' });
    }
});

// ============================================
// Задача 2.2: POST /tasks
// Назначение: Добавить новую задачу
// Body: { title, description, priority, status }
// ============================================
app.post('/tasks', async (req, res) => {
    try {
        // TODO: Извлечь данные из тела запроса
        const { title, description, priority, status } = req.body;

        // TODO: Валидация - проверить, что title заполнен
        // Подсказки:
        // 1. Проверить: !title || !title.toString().trim()
        if (!title || !title.toString().trim()) {
            return res.status(400).json({ error: 'Название обязательно' })
        }

        // 2. Если пусто: return res.status(400).json({ error: 'Название обязательно' });

        // TODO: Валидация - проверить, что description заполнен
        // Если пусто: return res.status(400).json({ error: 'Описание обязательно' });

        if (!description || !description.toString().trim()) {
            return res.status(400).json({ error: 'Описание обязательно' });
        }

        // TODO: Валидация - проверить, что priority один из: 'low', 'medium', 'high'
        // Подсказки:
        // 1. Создайте массив допустимых значений: const validPriorities = ['low', 'medium', 'high'];
        // 2. Проверить: !validPriorities.includes(priority)
        // 3. Если не валидно: return res.status(400).json({ error: 'Приоритет должен быть: low, medium или high' });

        const validPriorities = ['low', 'medium', 'high']

// validPriroties

        if (!validPriorities.includes(priority)) {
            return res.status(400).json({ error: 'Приоритет должен быть: low, medium или high' })
        }

        // TODO: Валидация - проверить, что status один из: 'todo', 'in_progress', 'done'
        // Подсказки:
        // 1. Создайте массив допустимых значений: const validStatuses = ['todo', 'in_progress', 'done'];
        // 2. Проверить: !validStatuses.includes(status)
        // 3. Если не валидно: return res.status(400).json({ error: 'Статус должен быть: todo, in_progress или done' });

        const validStatuses = ['todo', 'in_progress', 'done']
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Статус должен быть: todo, in_progress или done' })
        }

        // TODO: Выполнить INSERT запрос
        // Подсказки:
        // 1. SQL: INSERT INTO tasks (title, description, priority, status) VALUES ($1, $2, $3, $4) RETURNING *
        // 2. Используйте trim() для удаления пробелов
        // 3. Передайте параметры: [title.trim(), description.trim(), priority, status]
        // 4. const result = await pool.query('SQL', [параметры]);

        const result = await pool.query('INSERT INTO tasks (title, description, priority, status) VALUES ($1, $2, $3, $4) RETURNING *', [title.trim(), description.trim(), priority, status])

        res.status(201).json(result.rows[0])
        // TODO: Вернуть созданную задачу со статусом 201
        // res.status(201).json(result.rows[0]);

    } catch (err) {
        console.error(err);
        // TODO: Вернуть ошибку с статусом 500
        res.status(500).json({ error: 'ошибка при добавлении' })
    }
});

// ============================================
// Задача 2.3: PUT /tasks/:id
// Назначение: Обновить существующую задачу
// Body: { title, description, priority, status }
// ============================================
app.put('/tasks/:id', async (req, res) => {
    try {
        // TODO: Извлечь id из параметров маршрута
        const { id } = req.params;

        // TODO: Извлечь данные из тела запроса
        const { title, description, priority, status } = req.body;

        // TODO: Валидация полей (аналогично POST /tasks)

        if (!title || !title.toString().trim()) {
            return res.status(400).json({ error: 'Название обязательно' })
        }

        if (!description || !description.toString().trim()) {
            return res.status(400).json({ error: 'Описание обязательно' })
        }

        const validPriorities = ['low', 'medium', 'high']
        if (!validPriorities.includes(priority)) {
            return res.status(400).json({ error: 'Приоритет должен быть: low, medium или high' })
        }

        const validStatuses = ['todo', 'in_progress', 'done']
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Статус должен быть: todo, in_progress или done' })
        }

        // TODO: Выполнить UPDATE запрос
        // Подсказки:
        // 1. SQL: UPDATE tasks SET title = $1, description = $2, priority = $3, status = $4 WHERE id = $5 RETURNING *
        // 2. Параметры: [title.trim(), description.trim(), priority, status, id]
        // 3. const result = await pool.query('SQL', [параметры]);

        const result = await pool.query('UPDATE tasks SET title = $1, description = $2, priority = $3, status = $4 WHERE id = $5 RETURNING *', [title.trim(), description.trim(), priority, status, id])

        // TODO: Проверить, что задача была найдена
        // Подсказки:
        // 1. if (result.rows.length === 0)
        // 2. return res.status(404).json({ error: 'Задача не найдена' });

        if (result.rows.length === 0) return res.status(404).json({ error: 'Задача не найдена' })

        // TODO: Вернуть обновленную задачу
        // res.json(result.rows[0]);
        res.json(result.rows[0])

    } catch (err) {
        console.error(err);
        // TODO: Вернуть ошибку с статусом 500
        res.status(500).json({ error: "Ошибка при обновлении" })
    }
});

// ============================================
// Задача 2.4: DELETE /tasks/:id
// Назначение: Удалить задачу по id
// ============================================
app.delete('/tasks/:id', async (req, res) => {
    try {
        // TODO: Извлечь id из параметров маршрута
        const { id } = req.params;

        // TODO: Выполнить DELETE запрос
        // Подсказки:
        // 1. SQL: DELETE FROM tasks WHERE id = $1 RETURNING id
        // 2. Параметры: [id]
        // 3. const result = await pool.query('SQL', [параметры]);
        const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING id', [id])

        // TODO: Проверить, что задача была найдена и удалена
        // Подсказки:
        // 1. if (result.rows.length === 0)
        // 2. return res.status(404).json({ error: 'Задача не найдена' });

        if (result.rows.length === 0) return res.status(404).json({ error: 'Задача не найдена' });

        res.json({ id: result.rows[0].id })

        // TODO: Вернуть id удаленной задачи
        // res.json({ id: result.rows[0].id });

    } catch (err) {
        console.error(err);
        // TODO: Вернуть ошибку с статусом 500
        res.status(500).json({ error: 'Ошибка при удалении' })
    }
});

// Запуск сервера
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
    console.log('Доступные эндпоинты:');
    console.log('  GET    /tasks     - Получить все задачи');
    console.log('  POST   /tasks     - Добавить задачу');
    console.log('  PUT    /tasks/:id - Обновить задачу');
    console.log('  DELETE /tasks/:id - Удалить задачу');
});
