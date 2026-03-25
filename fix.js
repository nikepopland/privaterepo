const fs = require('fs');
const file = 'C:\\Users\\admin\\.openclaw\\devices\\paired.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
delete data['9c3056ab51539fe614ad07582722703afcfc066c2ce2d56016e18f5889ef3789'];
fs.writeFileSync(file, JSON.stringify(data, null, 2));
console.log('Fixed');
