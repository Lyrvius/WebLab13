const http = require('http');
const os = require('os');
const randomatic = require('randomatic');

// Базовий веб-сервер
const server = http.createServer((req, res) => {
    // randomatic для генерації випадкового пароля та коду
    const randomPassword = randomatic('*', 12); 
    const randomCode = randomatic('0', 6);

    // Інформація про систему через модуль os
    const userName = os.userInfo().username;
    const platform = os.platform();

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    
    // HTML-сторінку
    const htmlResponse = `
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Node.js application</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="bg-light d-flex align-items-center justify-content-center vh-100">
            <div class="card shadow p-5 text-center">
                <h1 class="text-primary mb-4">Node.js test!</h1>
                
                <div class="mb-4">
                    <p class="lead mb-1">Generated Password:</p>
                    <h3 class="text-danger">${randomPassword}</h3>
                </div>
                
                <div class="mb-4">
                    <p class="lead mb-1">Random PIN-code:</p>
                    <span class="badge bg-success fs-4">${randomCode}</span>
                </div>

                <hr>
                
                <p class="text-muted mt-3 mb-0">
                    <small>Server started by user <strong>${userName}</strong> on platform <strong>${platform}</strong>.</small>
                </p>
            </div>
        </body>
        </html>
    `;
    
    res.end(htmlResponse);
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});