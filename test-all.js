const http = require('http');

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc3NzA3NjE5NCwiZXhwIjoxNzc3NjgwOTk0fQ.-dOgBmZhh-qnB_mNjbkcWgMOYzrZyJoPaUo4BV9aNgA';

function makeRequest(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(data) }));
    });
    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

async function runTests() {
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };

  // GET all tasks
  console.log('=== GET TASKS ===');
  const getRes = await makeRequest({ hostname: 'localhost', port: 3000, path: '/api/tasks', method: 'GET', headers });
  console.log('Status:', getRes.status);
  console.log('Tasks:', getRes.data.tasks?.length || 0);

  // GET stats
  console.log('\n=== GET STATS ===');
  const statsRes = await makeRequest({ hostname: 'localhost', port: 3000, path: '/api/users/stats', method: 'GET', headers });
  console.log('Status:', statsRes.status);
  console.log('Stats:', JSON.stringify(statsRes.data));

  // Toggle task
  console.log('\n=== TOGGLE TASK ===');
  const toggleRes = await makeRequest(
    { hostname: 'localhost', port: 3000, path: '/api/tasks/1/toggle', method: 'PATCH', headers },
    JSON.stringify({})
  );
  console.log('Status:', toggleRes.status);
  console.log('Task:', toggleRes.data.task?.completed);

  // GET profile
  console.log('\n=== GET PROFILE ===');
  const profileRes = await makeRequest({ hostname: 'localhost', port: 3000, path: '/api/users/profile', method: 'GET', headers });
  console.log('Status:', profileRes.status);
  console.log('User:', profileRes.data.user?.username);
}

runTests().catch(console.error);