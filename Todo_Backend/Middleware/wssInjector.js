
export default function wssInjector(req,res,next){
    req.wss=req.app.get('wss')
    next();
};