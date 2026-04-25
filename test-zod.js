const { z } = require('zod');

const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  username: z.string()
    .min(3, 'Username debe tener al menos 3 caracteres')
    .max(20, 'Username debe tener máximo 20 caracteres')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username solo puede contener letras, números y guiones bajos'),
  password: z.string()
    .min(6, 'Password debe tener al menos 6 caracteres'),
  name: z.string().max(100, 'Nombre muy largo').optional()
});

const data = {
  email: 'carlos@test.com',
  username: 'carlos',
  password: '123456',
  name: 'Carlos'
};

const result = registerSchema.safeParse(data);
console.log('Result:', JSON.stringify(result, null, 2));