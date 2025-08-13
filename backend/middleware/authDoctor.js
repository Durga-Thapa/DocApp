import jwt from 'jsonwebtoken';

//Doctor authentication
const authDoctor = async (req, res, next) => {
  try {
    const { dtoken } = req.headers;

    if (!dtoken) {
      return res.json({ success: false, message: 'Not Authorized. Doctor login required.' });
    }

    const token_decode = jwt.verify(dtoken, process.env.JWT_SECRET);

   req.body.docId= token_decode.id

    next();

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

export default authDoctor;
