const fs=require("fs");

// //sync.. blocking...
// fs.writeFileSync("./text.txt","hello world");

// //async.. non blocking...
// fs.writeFile("./test.txt","hello world async",(err)=>{})

// //sync... blocking...
// console.log('1');
// const result=fs.readFileSync("contacts.txt","utf-8")
// console.log(result);
// console.log('2');

//Async... Non-blocking...
console.log('1');
fs.readFileSync("contacts.txt","utf-8",(err,result)=>{
    console.log(result);
});
console.log('2');