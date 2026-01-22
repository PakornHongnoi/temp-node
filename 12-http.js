const http = require('http');

const server = http.createServer((req,res) => {
    if(req.url === '/'){
        res.end('test end');
        return;
    }
    if(req.url === '/about'){
        res.end('here is history');
        return;
    }
    res.end(`<h1>Oops!</h1><p>test page</p>`);
    // return;
});

server.listen(5000);