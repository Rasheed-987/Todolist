import mongoose from "mongoose";
import { todoModel } from "../Model/TodoListModel.js";
 
export const Todolist= async (req,res)=>{
    try{
        const wss = req.wss;
       

        const {title,Completed}=req.body;
        console.log(title)
        const todolist=new todoModel({title,Completed})
        await todolist.save();
        
        // Get WebSocket server from Express app
        console.log("📡 Broadcasting to", wss.clients.size, "clients");
        // Broadcast new task

        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify({
                    type: 'NEW_TASK',
                    data: todolist
                }));
            }
        });
        res.status(200).json("done");



    }
    catch(e){
        res.status(400).json({error:e.message})
    }


}

export const updatetodo= async (req,res)=>{
    try{
        const wss = req.wss;
        const { todoId, taskId, description, Completed } = req.body;
console.log(req.body);
  let updatetodo = await todoModel.findOneAndUpdate({_id: todoId, "title._id": taskId },
      {
        $set: {
          "title.$.description": description,
          "title.$.Completed": Completed,
        },
      },{new:true})
 if(updatetodo){

        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify({
                    type: 'NEW_TASK',
                    data: updatetodo
                }));
            }
        });
        res.status(200).json("done");
 }
 else{
    res.status(400).json('could found')
 }
}
    catch(e){
        res.status(400).json({error:e.message})
    }
}


export const deleteSpecificTodo= async(req,res)=>{
    try{
        const wss = req.wss;
            const {itemtoDelete}=req.body;
            console.log(itemtoDelete)
            const {id}=req.params;
            console.log(id)
            const deletetodo=await todoModel.updateOne({_id:id},{$pull:{title:{_id:itemtoDelete}}},{new:true})
            wss.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify({
                        type: 'NEW_TASK',
                        data: deletetodo
                    }));
                }
            });
            res.status(200).json({ message: "Item deleted successfully"})

       if(!deletetodo){

           res.status(400).json({error:e.message})
       }
    
        }
    catch(e){
        res.status(400).json({error:e.message})
    }
}
export const deleteTodo= async (req,res)=>{
    try{
        const wss=req.wss;
const {id}=req.params;
console.log(id);
await todoModel.deleteOne({_id:id})
res.status(200).json({message:"item deleted successfully"})
wss.clients.forEach(client => {
    if(client.readyState === WebSocket.OPEN){
        client.send(JSON.stringify({
            type: 'NEW_TASK',
            data: deletetodo
        }));
    }
})
    }
catch(e){
    res.status(400).json({error:e.message})
}    

}
