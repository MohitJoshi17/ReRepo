const http = require("http");
const server = http.createServer((req, res)=>{
    if (req.url === "/"){
        res.end("Hi there, welcome to my homepage");
    }
    else if (req.url === "/about"){
        res.end("Hi there, this is the about us section");
    }
    else{
        res.end(`
            <h1>Oops!</h1>
            <p>It seems like this page is not available</p>
            <a href="/">Back to homepage</a>
            `);
    };
});

server.listen(5000);