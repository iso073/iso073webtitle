const prisma = require('../../../lib/prisma')
const jwt = require('jsonwebtoken')

export default async function handler(req, res) {
  const { id } = req.query

  // All mutating methods require admin auth
  const auth = req.headers.authorization || ''
  const token = auth.split(' ')[1]
  try {
    const secret = process.env.JWT_SECRET || 'dev-secret'
    const payload = jwt.verify(token, secret)
    if (!payload || payload.role !== 'admin') {
      return res.status(401).json({ error: 'Unauthorized' })
    }
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  if (req.method === 'DELETE') {
    try {
      // First fetch the category to get its name
      const category = await prisma.category.findUnique({
        where: { id: Number(id) }
      })

      if (!category) {
        return res.status(404).json({ error: 'Category not found' })
      }

      // Delete all products that belong to this category
      await prisma.product.deleteMany({
        where: { category: category.name }
      })

      // Then delete the category itself
      await prisma.category.delete({
        where: { id: Number(id) }
      })

      return res.status(204).end()
    } catch (err) {
      return res.status(500).json({ error: err.message })
    }
  }

  res.setHeader('Allow', ['DELETE'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
