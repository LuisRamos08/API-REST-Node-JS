import express from 'express';
import morgan from 'morgan';
import { readData, writeData } from './crud-operations.js';

const app = express();
const PORT = 3000;

// Logging con morgan
app.use(morgan('combined'));

// Middleware para JSON
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/', (req, res) => {
  res.send('Bienvenidos a mi primer API REST con Express!');
});

app.get('/books', (req, res) => {
  const data = readData();
  res.json(data.books);
});

app.get('/books/:id', (req, res) => {
  const data = readData();
  const id = parseInt(req.params.id);
  const book = data.books.find(book => book.id === id);
  if (book) {
    res.json(book);
  } else {
    res.status(404).send('Book not found');
  }
});

app.post('/books', (req, res) => {
  const data = readData();
  const body = req.body;
  const newBook = {
    id: data.books.length + 1,
    ...body
  };
  data.books.push(newBook);
  writeData(data);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const data = readData();
  const body = req.body;
  const id = parseInt(req.params.id);
  const bookIndex = data.books.findIndex(book => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).send('Book not found');
  }

  data.books[bookIndex] = { 
    ...data.books[bookIndex], 
    ...body 
  };
  writeData(data);
  res.json({ message: 'Book updated successfully' });
});
