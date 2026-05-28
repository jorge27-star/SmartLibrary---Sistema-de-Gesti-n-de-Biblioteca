const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');
const userService = require('../services/userService');
const { JWT_SECRET } = require('../config');

jest.mock('../services/userService');

describe('Usuarios API', () => {
  const adminToken = jwt.sign({ id: 1, email: 'admin@test.com', rol: 'admin' }, JWT_SECRET, { expiresIn: '1h' });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/usuarios devuelve lista de usuarios para admin', async () => {
    userService.getUsers.mockResolvedValue([{ id: 1, nombre: 'Admin', email: 'admin@test.com', rol: 'admin' }]);

    const response = await request(app)
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(1);
  });

  test('POST /api/usuarios crea un usuario nuevo', async () => {
    userService.createUserRecord.mockResolvedValue({ id: 2, nombre: 'Usuario', email: 'user@test.com', rol: 'user' });

    const response = await request(app)
      .post('/api/usuarios')
      .send({ nombre: 'Usuario', email: 'user@test.com', password: 'password123', rol: 'user' });

    expect(response.status).toBe(201);
    expect(response.body.data.email).toBe('user@test.com');
  });

  test('PUT /api/usuarios/:id rechaza sin token', async () => {
    const response = await request(app)
      .put('/api/usuarios/2')
      .send({ nombre: 'Usuario Change' });

    expect(response.status).toBe(401);
  });
});
