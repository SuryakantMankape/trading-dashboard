let price = 100;

function generatePrice() {
  const change = (Math.random() - 0.5) * 2;
  price = +(price + change).toFixed(2);
  return price;
}

module.exports = { generatePrice };
                   