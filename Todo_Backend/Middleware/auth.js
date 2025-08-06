import jwt from 'jsonwebtoken';

const auth=(req,res,next)=>{
    const authHeader = req.header('Authorization');
    console.log(authHeader)
    const token=authHeader.split(' ')[1];
    console.log(token)
    if(!token)
        return res.status(401).json({error:'Acess Denied'})
    try{
        const decode= jwt.verify(token,process.env.SECRET_KEY)
        req.body=decode;
        next();
    }
    catch(err){
        res.status(401).json({ error: 'Invalid token' });
    }

};
export default auth