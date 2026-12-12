const jwt=require('jsonwebtoken');
function auth(req,res,next){const h=req.headers.authorization||'';const token=h.startsWith('Bearer ')?h.slice(7):null;if(!token)return res.status(401).json({message:'Sign in is required'});try{req.user=jwt.verify(token,process.env.JWT_SECRET);next()}catch{return res.status(401).json({message:'Session expired or invalid. Please sign in again.'})}}
function allow(...roles){return (req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({message:'Your account role does not have permission for this action'})}
module.exports={auth,allow};
