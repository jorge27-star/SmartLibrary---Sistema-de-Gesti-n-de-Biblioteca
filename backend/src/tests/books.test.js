const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');
const bookService = require('../services/bookService');
const { JWT_SECRET } = require('../config');

jest.mock('../services/bookService');

describe('Libros API', () => {
  const token = jwt.sign({ id: 1, email: 'admin@test.com', rol: 'admin' }, JWT_SECRET, { expiresIn: '1h' });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/libros devuelve lista de libros autenticado', async () => {
    bookService.getBooks.mockResolvedValue([{ id: 1, codigo: 'B001', titulo: 'Libro prueba', autor: 'Autor', categoria: 'Ficción', stock: 10, estado: 'disponible' }]);

    const response = await request(app)
      .get('/api/libros')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
  });

  test('POST /api/libros crea un libro nuevo', async () => {
    bookService.createBookRecord.mockResolvedValue({ id: 2, codigo: 'B002', titulo: 'Nuevo libro', autor: 'Autor', categoria: 'Historia', stock: 5, estado: 'disponible' });

    const response = await request(app)
      .post('/api/libros')
      .set('Authorization', `Bearer ${token}`)
      .send({ codigo: 'B002', titulo: 'Nuevo libro', autor: 'Autor', categoria: 'Historia', stock: 5 });

    expect(response.status).toBe(201);
    expect(response.body.data.codigo).toBe('B002');
  });
});
