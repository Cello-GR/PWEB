const fs = require('fs'); //carregando modulo do filesystem
const data = fs.readFileSync('file.txt');
//ex bloqueada aqui até o arquivo ser lido
console.log(data.toString());