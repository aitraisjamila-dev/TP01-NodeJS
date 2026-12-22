const http = require('http');

const students = [
  { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
  { id: 2, nom: 'Amrani', prenom: 'Yassine', filiere: 'DEV' },
  { id: 3, nom: 'Alaoui', prenom: 'Salma', filiere: 'DS' },
  { id: 4, nom: 'Bennani', prenom: 'Omar', filiere: 'DEV' },
  { id: 5, nom: 'Idrissi', prenom: 'Lina', filiere: 'Cloud' }
];

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.end('Bienvenue');
  } else if (req.method === 'GET' && req.url === '/students') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(students));
  } else if (req.method === 'GET' && req.url === '/about') {
    res.end('Student API - Node.js');
  } else if (req.method === 'GET' && req.url === '/health') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ status: 'ok' }));
  } else {
    res.statusCode = 404;
    res.end('Page introuvable');
  }
});

server.listen(3000, () => {
  console.log('Student API : http://localhost:3000');
});