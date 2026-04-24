const { z } = require('zod');

// Validation schemas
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

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Password requerido')
});

const taskSchema = z.object({
  title: z.string()
    .min(1, 'Título requerido')
    .max(200, 'Título muy largo'),
  description: z.string().max(1000, 'Descripción muy larga').optional(),
  priority: z.enum(['baja', 'media', 'alta']).optional(),
  dueDate: z.string().optional() // ISO date string
});

const taskUpdateSchema = z.object({
  title: z.string()
    .min(1, 'Título requerido')
    .max(200, 'Título muy largo').optional(),
  description: z.string().max(1000, 'Descripción muy larga').optional().nullable(),
  completed: z.boolean().optional(),
  priority: z.enum(['baja', 'media', 'alta']).optional(),
  dueDate: z.string().optional().nullable()
});

// Validation functions
const validateRegister = (data) => registerSchema.safeParse(data);
const validateLogin = (data) => loginSchema.safeParse(data);
const validateTask = (data) => taskSchema.safeParse(data);
const validateTaskUpdate = (data) => taskUpdateSchema.safeParse(data);

module.exports = {
  validateRegister,
  validateLogin,
  validateTask,
  validateTaskUpdate
};