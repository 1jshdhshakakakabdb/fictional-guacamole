const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const COUNTER_FILE = path.join(__dirname, 'counter.txt');

let visitCount = 0;

if (fs.existsSync(COUNTER_FILE)) {
  const data = fs.readFileSync(COUNTER_FILE, 'utf8');
  visitCount = parseInt(data) || 0;
}

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    visitCount++;


    fs.writeFileSync(COUNTER_FILE, visitCount.toString());

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Witaj na stronie! Odwiedziłeś ją już ${visitCount} razy.`);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Strona nie istnieje');
  }
});

server.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
const http = reguire('http');
http.createServer((req,res)) 
res.writehead (200,);
res.end('Hello World');
let nazwa = 'Kacper';
console.log('Nazywam die,${Tak}');
const kolory = ('czerwony' , 'zielony', 'niebieski');
kolory.forEach(kolor => console.log (kolor));

    

    


