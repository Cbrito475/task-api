const http = require('http');

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc3NzA3NjE5NCwiZXhwIjoxNzc3NjgwOTk0fQ.-dOgBmZhh-qnB_mNjbkcWgMOYzrZyJoPaUo4BV9aNgA';

const postData = JSON.stringify({
  title: 'Mi primera tarea',
  description: 'Esta es una tarea de prueba',
  priority: 'alta'
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/tasks',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': postData.length,
    'Authorization': `Bearer ${token}`
  }
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log('=== CREATE TASK ===');
    console.log('Status:', res.statusCode);
    console.log('Response:', JSON.stringify(JSON.parse(data), null, 2));
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.write(postData);
req.end();