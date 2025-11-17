export const permit = (...allowedRoles) => {
  return (req,res,next) => {
    const role = req.user?.role;
    if(!role) return res.status(403).json({ msg: 'No role found' });
    if(allowedRoles.includes(role)) return next();
    return res.status(403).json({ msg: 'Forbidden: insufficient role' });
  };
};
