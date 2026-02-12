const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== Задание 1 =====
app.get('/', (req, res) => {
    res.send('Hello, Express!');
});

// ===== Задание 2 =====
app.get('/user/:id', (req, res) => {
    res.json({ id: req.params.id });
});

// ===== Задание 3 ======
app.get('/book/:author/:title', (req, res) => {
    res.json({
        author: req.params.author,
        title: req.params.title
    });
});

// ===== Задание 4 ====
app.get('/search', (req, res) => {
    res.json({
        query: req.query.q || null,
        limit: req.query.limit || null
    });
});

// ===== Задание 5 =======
app.post('/echo', (req, res) => {
    res.json(req.body);
});

// ===== Задание 6 =====
app.post('/form', (req, res) => {
    res.json(req.body);
});

// ===== Задание 7 ======
app.route('/data')
    .get((req, res) => {
        res.json({ method: 'GET' });
    })
    .post((req, res) => {
        res.json({
            method: 'POST',
            body: req.body
        });
    });

// ===== Задание 8 =====
app.get('/check/:number', (req, res) => {
    const num = parseInt(req.params.number);
    const result = num % 2 === 0 ? 'even' : 'odd';
    res.json({ result });
});

// ===== Задание 9 =========
app.post('/analyze', (req, res) => {
    const { text, numbers } = req.body;
    
    if (typeof text !== 'string' || !Array.isArray(numbers)) {
        return res.status(400).json({ error: 'Invalid input' });
    }

    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = numbers.length > 0 ? sum / numbers.length : 0;

    res.json({
        length: text.length,
        sum: sum,
        average: average
    });
});

// ===== Задание 10 =========
app.get('/calc/:operation/:a/:b', (req, res) => {
    const { operation } = req.params;
    const a = parseFloat(req.params.a);
    const b = parseFloat(req.params.b);
    
    let result;
    
    switch (operation) {
        case 'add':
            result = a + b;
            break;
        case 'sub':
            result = a - b;
            break;
        case 'mul':
            result = a * b;
            break;
        case 'div':
            if (b === 0) {
                return res.status(400).json({ error: 'Division by zero' });
            }
            result = a / b;
            break;
        default:
            return res.status(400).json({ error: 'Unknown operation' });
    }
    
    res.json({ result });
});

app.listen(3000, () => {
    console.log('🚀 Сервер запущен. Порт: 3000');
})