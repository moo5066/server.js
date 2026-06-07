

const express =require ('express')
//inistializing express
const app =express();


// routing

app.get('/',(req,res)=>{
    res.send('hello 🌎')
})


// routing
app .get  ('/users',(req,res)=>{
    res.send('this is users page')
})


app.listen(8000,function(){
    console.log("server is running on port 8000")
})
