const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');
const loanService = require('../services/loanService');
const { JWT_SECRET } = require('../config');

jest.mock('../services/loanService');

describe('Préstamos API', () => {
  const token = jwt.sign({ id: 2, email: 'user@test.com', rol: 'user' }, JWT_SECRET, { expiresIn: '1h' });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/prestamos devuelve préstamos del usuario', async () => {
    loanService.getLoans.mockResolvedValue([{ id: 1, usuario_id: 2, libro_id: 1, estado: 'activo' }]);

    const response = await request(app)
      .get('/api/prestamos')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data[0].usuario_id).toBe(2);
  });

  test('POST /api/prestamos crea un préstamo', async () => {
    loanService.createLoanRecord.mockResolvedValue({ id: 2, usuario_id: 2, libro_id: 1, estado: 'activo' });

    const response = await request(app)
      .post('/api/prestamos')
      .set('Authorization', `Bearer ${token}`)
      .send({ usuario_id: 2, libro_id: 1 });

    expect(response.status).toBe(201);
    expect(response.body.data.estado).toBe('activo');
  });
});
