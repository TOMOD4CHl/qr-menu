const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// menu data
const menu = [
  { id: 1, name: "Ramen", price: 800 },
  { id: 2, name: "Gyoza", price: 500 },
  { id: 3, name: "Beer", price: 600 }
];

// get menu
app.get('/api/menu', (req, res) => {
  res.json(menu);
});

// get orders
app.get('/api/orders', (req, res) => {
  const data = fs.readFileSync('orders.json');
  res.json(JSON.parse(data));
});

// create order
app.post('/api/orders', (req, res) => {
  const orders = JSON.parse(fs.readFileSync('orders.json'));
  
  const newOrder = {
    id: Date.now(),
    items: req.body.items,
    status: 'PENDING'
  };

  orders.push(newOrder);
  fs.writeFileSync('orders.json', JSON.stringify(orders, null, 2));

  res.json({ success: true });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});

app.post('/api/orders/:id/confirm', (req, res) => {
  const orders = JSON.parse(fs.readFileSync('orders.json'));

  const order = orders.find(o => o.id == req.params.id);
  if (order) order.status = 'CONFIRMED';

  fs.writeFileSync('orders.json', JSON.stringify(orders, null, 2));
  res.json({ success: true });
});
app.post('/api/orders/:id/reject', (req, res) => {
  const orders = JSON.parse(fs.readFileSync('orders.json'));

  const order = orders.find(o => o.id == req.params.id);
  if (order) order.status = 'REJECTED';

  fs.writeFileSync('orders.json', JSON.stringify(orders, null, 2));
  res.json({ success: true });
});