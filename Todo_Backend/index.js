import express, { Router } from 'express';
import 'dotenv/config';
import mongoose from 'mongoose';
import userRoutes from './Routes/routes.js'
import passport from 'passport';
import session from 'express-session';
import './Controllers/googleAuth.js'; 
import dotenv from 'dotenv';
import WebSocket, { WebSocketServer } from 'ws';
import { createClient } from 'redis';
import http from 'http';
import { json } from 'stream/consumers';
import  wssInjector from './Middleware/wssInjector.js'
const client = createClient();
const app=express();
dotenv.config(); // Ensure environment variables are loaded

app.use(express.json());
app.use(
    session({
      secret: process.env.SECRET_KEY,
      resave: false,
      saveUninitialized: false,
    })
  );
  
  client.on('error', err => console.log('Redis Client Error', err));

  //Attaching Websocket to http server
const server= http.createServer(app);
const wss = new WebSocketServer({ server});
  // Initialize Passport

  app.use(passport.initialize());
  app.use(passport.session());
  
app.use(wssInjector);
  app.set('wss', wss);
app.use('/', userRoutes);
app.get('/get',(req,res)=>{
  res.send('Response send')
})

// websocket on Server side 
wss.on('connection', function connection(ws) {
  ws.on('error', console.error);  
  ws.send(JSON.stringify({type:'INFO',message: 'Websocket Connected'}));
});


const DB_URL=process.env.DB_URL;
const db= async ()=>{
try{

    await mongoose.connect(DB_URL)
    
        console.log('Connected to MongoDB');
}
    catch(err){
        console.error('Failed to connect to MongoDB', err);
    }
}

db();

const Port=process.env.PORT||3000;

server.listen(Port,(err)=>{
    if(err){
        console.log(err)
        process.exit(1)
    }
    console.log(`servers is listening on  ${Port}`)
})
