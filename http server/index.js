const http=require('http');
const fs=require('fs');

const myServer=http.createServer((req,res)=>{
    const log=`${Date.now()}:New Req Recieved\n`;
    fs.appendFile('log.txt',log,(err,data)=>{
        switch(req.url){
            case '/':
                res.end('HomePage');
                break
            case '/about':
                res.end("i am king kohli");
                break;
            default:
                res.end('404 not found');
        }
        res.end('hello from server');
    });
});

myServer.listen(8000,()=>console.log('server started'));
