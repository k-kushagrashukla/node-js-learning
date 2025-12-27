const fs=require('fs');
// //synchronous call
// fs.writeFileSync('./text.txt',"hii niharika ji");
// //asynchronous 
// fs.writeFile('./text.txt',"hi shradhha ji",(err)=>)

//write file 
const result=fs.readFileSync("./number.txt","utf-8")
console.log(result);