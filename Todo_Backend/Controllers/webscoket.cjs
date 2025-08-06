// websocketServer.js
const WebSocket = require('ws');
// websocket on client side

const ws = new WebSocket('ws://localhost:2001'); // ✅


ws.on('open', () => {
  console.log('✅ Connected to WebSocket server');
});

ws.on('message',(data)=>{
  console.log(`Received message: ${data}`)
  const message=JSON.parse(data);
  console.log('new task',message.data)
})

