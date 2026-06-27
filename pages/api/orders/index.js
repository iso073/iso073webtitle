const prisma = require('../../../lib/prisma')

export default async function handler(req, res){
  if (req.method === 'GET'){
    // admin only
    const auth = req.headers.authorization || ''
    const token = auth.split(' ')[1]
    const jwt = require('jsonwebtoken')
    try { const secret = process.env.JWT_SECRET || 'dev-secret'; const payload = jwt.verify(token, secret); if (!payload || payload.role!=='admin') throw new Error() } catch(e){ return res.status(401).json({ error: 'Unauthorized' }) }
    const orders = await prisma.order.findMany({ orderBy: { createdAt: 'desc' }, include: { items: true } })
    return res.status(200).json(orders)
  }

  if (req.method === 'POST'){
    const { customerName, customerPhone, address, items } = req.body || {}
    if (!customerName || !address || !items || !Array.isArray(items) || items.length===0) return res.status(400).json({ error: 'Invalid' })
    const total = items.reduce((s,it)=>s + it.price * it.quantity, 0)
    try{
      const order = await prisma.order.create({ data: { customerName, customerPhone, address, total, items: { create: items.map(i=>({ productId: i.id, name: i.name, price: i.price, quantity: i.quantity })) } }, include: { items: true } })
      return res.status(201).json(order)
    } catch (e){ return res.status(500).json({ error: e.message }) }
  }

  res.setHeader('Allow', ['GET','POST'])
  res.status(405).end()
}
