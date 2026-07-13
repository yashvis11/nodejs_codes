const http = require('http')
const fs =  require('fs')
const path = require('path') //for getting to know the type of the file hosted
//and anything path related
const port = 8080

const server = http.createServer((req, res)=>{
    /*path.join is used to join the different parameters given to it in string
    and make a new path. __dirname stands for current directory name(as that 
    is where the current file is) the second parameter is determined by whether the url
    is a "/". Thus,  true or false is evaluated, if true the next parameter 
    will be index.html*/
    //req.url here contains the file name which will appear after the /
    const filePath = path.join(__dirname, req.url === '/' ? "index.html" : req.url);
    //extract the extension of the file so the browser knows how to render it
    const extName = path.extname(filePath).toLowerCase()
    /*MIME types are standart internet formats used to tell browsers
    what kind of data a file contains helping them render the file 
    */
    const mimeTypes = {
      ".html": "text/html",
      ".css": "text/css",
      ".js": "text/javascript",
      ".png": "image/png",
    };

    /*the internet MIME format sent in the http header as metadata
    application/octet-stream: a default fallback which occurs when the mime type
    does not have the extension of the requested file. Here, the browser
    considers it as a binary file and downloads it so another app on the user's 
    computer can open it*/
    const contentType = mimeTypes[extName] || 'application/octet-stream'

    fs.readFile(filePath, (err, content)=>{
        if(err){
            if(err.code === "ENOENT"){
              //'Content-type': "text/html" here, server is sending a string as error 
              res.writeHead(404, { "Content-type": "text/html" });
              //.end to end the connection after the body is delivered
              res.end("404: File Not Found Dude");
            }
        }else{
          //'Content-Type': contentType tells which type of file is being hosted on the site
          res.writeHead(200, { "Content-Type": contentType });
          res.end(content, "utf-8");
        }
    })
});
server.listen(port, ()=>{
    console.log(`Server listening on port ${port}`);
})