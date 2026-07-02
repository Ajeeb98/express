import http from "http";
import express from "express";

//* creating express app
const app = express();

const handler = (req, res) => { 
};    

//* creating server
const server = http.createServer(app);
    

    




//get / user => handler1
//get / products => handler2
//get/ users => handler3
//get/products => handler4

//app.method(path,handler)
//?get /
app.get("/",(req,res) =>{
    res.send("<h1>HomePage</h1>");
} );

//! CRUD -> c=create/ post, r= read/get, U=update/ put/ patch, D= delete/delete

//?get / users
app.get("/users",(req,res)=>{
    res.send("<h1>All Users</h1>");
});

//* create user
app.post("/users",(req,res)=>{
    res.send("<h1> User created</h1>");
});

//* update
app.put("/users",(req,res)=>{
    res.send("<h1> User Updated</h1>");
});

//*delete
app.delete("/users",(req,res) =>{
    res.send("<h1> User deleted</h1>");
});

//? get/ all products
app.get("/products",(req,res)=>{
    res.send("<h1>All Products</h1>");
});

//*create products

app.post("/products",(req,res)=>{
    res.send("<h1>Product Created</h1>");
});

//* update products
app.put("/products",(req,res) =>{
    res.send("<h1>Product Updated</h1>");
});

//* delete product
app.delete("/products",(req,res)=>{
    res.send("<h1>Product deleted</h1>");
});


//* listening on the port
//83, 443, 22 ,
//ip add
// port 0-65535
app.listen(8000, () => {
    console.log(`server is running at http://localhost:8000`);
    console.log("press ctrl+c to close the server");
});


//? express js

