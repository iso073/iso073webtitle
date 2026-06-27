import jwt from 'jsonwebtoken'

export default function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end()
  const { password } = req.body || {}
  const ADMIN = process.env.ADMIN_PASSWORD || ''
  if (!ADMIN) return res.status(500).json({ error: 'Server misconfigured: ADMIN_PASSWORD not set' })
  if (password !== ADMIN) return res.status(401).json({ error: 'Invalid credentials' })

  const secret = process.env.JWT_SECRET || 'dev-secret'
  const token = jwt.sign({ role: 'admin' }, secret, { expiresIn: '8h' })
  res.status(200).json({ token })
}
