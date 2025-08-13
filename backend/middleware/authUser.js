import jwt from 'jsonwebtoken';

//admin authentication
const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res.json({ success: false, message: 'Not Authorized. Admin login required.' });
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

   req.body.userId= token_decode.id

    next();
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

export default authUser;
