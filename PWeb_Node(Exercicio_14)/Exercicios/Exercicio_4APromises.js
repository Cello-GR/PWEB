function Parte1(){
    for(let i=1; i<= 10; i++){
        console.log("Primeira parte: " + i);
    }
}
setTimeout(Parte1, 2000); 
const fs = require('fs').promises; //importa com promisses
fs.readFile('file.txt', 'utf-8') //o utf8 inibe a necessidade de toString
.then(data =>{
    const registros = data.split('\n');
    registros.forEach((index, registro) => {
        console.log("    Segunda parte: " + registro + " " + index);
    });
})
.catch(err => {
    console.error("Erro ao ler o arquivo:", err);
});