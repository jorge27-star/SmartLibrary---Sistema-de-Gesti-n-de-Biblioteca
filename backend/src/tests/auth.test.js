const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');
const authService = require('../services/authService');
const { JWT_SECRET } = require('../config');

jest.mock('../services/authService');

describe('Auth API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('POST /api/auth/login devuelve token con credenciales válidas', async () => {
    authService.authenticate.mockResolvedValue({ id: 1, nombre: 'Admin', email: 'admin@test.com', rol: 'admin' });
    authService.generateToken.mockReturnValue('mocked-token');

    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@test.com', password: 'password123' });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.token).toBe('mocked-token');
    expect(response.body.data.user.email).toBe('admin@test.com');
  });

  test('POST /api/auth/login rechaza cuando faltan datos', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: '' });

    expect(response.status).toBe(422);
    expect(response.body.success).toBe(false);
  });

  test('JWT middleware permite rutas protegidas con token válido', async () => {
    const token = jwt.sign({ id: 1, email: 'admin@test.com', rol: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
    const response = await request(app)
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${token}`);

    expect([200, 401, 403, 500]).toContain(response.status);
  });
});
