import { signin, signup } from "../Controllers/controller.js";
import auth from "../Middleware/auth.js";
import passport from 'passport';
import express from 'express';
import { deleteSpecificTodo, deleteTodo, Todolist, updatetodo } from "../Controllers/Todolist.js";


const router = express.Router();
router.post('/signup', signup);
router.post('/signin',signin)
router.get('/protected', auth, (req, res) => {
    res.status(200).json({ message: 'Access Granted' });
});
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google Callback Route
router.get('/auth/google/callback', passport.authenticate('google', { session: false }), (req, res) => {
  
  if (!req.user) {
    return res.status(401).json({ message: "Google authentication failed" });
  }

  // Send token to client
  res.send("<h1>successful</h1>");
});
router.post('/todolist',Todolist)
// router.post('/todolistupdate/:id',update)
router.post('/deleteSpecifictodo/:id',deleteSpecificTodo)
router.post('/deletetodo/:id',deleteTodo)
router.post('/updatetodo',updatetodo)




export default router