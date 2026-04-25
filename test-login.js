const http = require('http');

const postData = JSON.stringify({
  email: 'carlos@test.com',
  password: '123456'
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': postData.length
  }
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log('=== LOGIN ===');
    console.log('Status:', res.statusCode);
    const json = JSON.parse(data);
    console.log('Token:', json.token ? 'OK' : 'MISSING');
    console.log('Response:', JSON.stringify(json, null, 2));
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.write(postData);
req.end();