import jwt from 'jsonwebtoken';

const authAdmin = async (req, res, next) => {
  try {
    const { atoken } = req.headers;

    if (!atoken) {
      return res.status(401).json({ success: false, message: 'Not Authorized. Admin login required.' });
    }

    const decoded = jwt.verify(atoken, process.env.JWT_SECRET);

    if (decoded.email !== process.env.ADMIN_EMAIL || decoded.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not Authorized. Invalid Admin credentials.' });
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ success: false, message: 'Not Authorized. ' + error.message });
  }
};

export default authAdmin;
