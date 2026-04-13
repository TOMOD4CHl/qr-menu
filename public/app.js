let cart = [];

fetch('/api/menu')
  .then(res => res.json())
  .then(data => {
    const menuDiv = document.getElementById('menu');

    data.forEach(item => {
      const btn = document.createElement('button');
      btn.innerText = `${item.name} - ¥${item.price}`;
      btn.onclick = () => addToCart(item);
      menuDiv.appendChild(btn);
      menuDiv.appendChild(document.createElement('br'));
    });
  });

function addToCart(item) {
  cart.push(item);
  alert(item.name + ' added');
}

function submitOrder() {
  fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ items: cart })
  }).then(() => {
    alert('Order sent!');
    cart = [];
  });
}