const prisma = require('../../../lib/prisma')

export default async function handler(req, res){
  const { id } = req.query
  // admin-only endpoints for viewing/updating
  const auth = req.headers.authorization || ''
  const token = auth.split(' ')[1]
  const jwt = require('jsonwebtoken')
  try { const secret = process.env.JWT_SECRET || 'dev-secret'; const payload = jwt.verify(token, secret); if (!payload || payload.role!=='admin') throw new Error() } catch(e){ return res.status(401).json({ error: 'Unauthorized' }) }

  if (req.method === 'GET'){
    const order = await prisma.order.findUnique({ where: { id: Number(id) }, include: { items: true } })
    if (!order) return res.status(404).json({ error: 'Not found' })
    return res.status(200).json(order)
  }

  if (req.method === 'PUT'){
    const { status } = req.body || {}
    if (!status) return res.status(400).json({ error: 'status required' })
    const order = await prisma.order.update({ where: { id: Number(id) }, data: { status } })
    return res.status(200).json(order)
  }

  res.setHeader('Allow', ['GET','PUT'])
  res.status(405).end()
}
