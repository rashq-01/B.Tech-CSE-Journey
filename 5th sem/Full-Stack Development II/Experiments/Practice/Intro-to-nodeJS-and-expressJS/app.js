const express = require('express');

const app = express();

app.use(express.json());

app.get('/',(req,res)=>{
    res.send(`<div>
                    <a href="/">Home</a>
                    <a href="/profile">Profile</a>
                    <a href="/about">About</a>
                    <a href="/help">Help</a>
                    <a href="/contact">Contact-us</a>
                    <br>
                    <br>
                    <br>
                    <h1> Hello world</h1>
                    
                </div>`);
});

app.get('/profile',(req,res)=>{
    res.send(`<div>
                    <a href="/">Home</a>
                    <a href="/profile">Profile</a>
                    <a href="/about">About</a>
                    <a href="/help">Help</a>
                    <a href="/contact">Contact-us</a>
                    <br>
                    <br>
                    <br>
                    <h1> This is a profile section</h1>
                    
                </div>`);
});

app.get('/about',(req,res)=>{
    res.send(`<div>
                    <a href="/">Home</a>
                    <a href="/profile">Profile</a>
                    <a href="/about">About</a>
                    <a href="/help">Help</a>
                    <a href="/contact">Contact-us</a>
                    <br>
                    <br>
                    <br>
                    <h1>This is about section</h1>
                    
                </div>`);
});

app.get('/help',(req,res)=>{
    res.send(`<div>
                    <a href="/">Home</a>
                    <a href="/profile">Profile</a>
                    <a href="/about">About</a>
                    <a href="/help">Help</a>
                    <a href="/contact">Contact-us</a>
                    <br>
                    <br>
                    <br>
                    <h1>This is HELP section.</h1>
                    
                </div>`);
});

app.get('/contact',(req,res)=>{
    res.send(`<div>
                    <a href="/">Home</a>
                    <a href="/profile">Profile</a>
                    <a href="/about">About</a>
                    <a href="/help">Help</a>
                    <a href="/contact">Contact-us</a>
                    <br>
                    <br>
                    <br>
                    <h1>This is Contact-Us section</h1>
                    
                </div>`);
});

app.listen(4000,()=>{
    console.log("Server started on http://localhost:4000");
})