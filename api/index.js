const app = require('../src/app')
const connectDB = require('../src/config/db')
let dbPromise
module.exports = async (req, res) => {
  try {
    if (!dbPromise) dbPromise = connectDB()
    await dbPromise
  } catch (e) {
    dbPromise = null
    return res.status(503).json({ message: 'Database unavailable' })
  }
  return app(req, res)
}
