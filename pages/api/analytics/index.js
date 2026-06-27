const prisma = require('../../../lib/prisma')
const jwt = require('jsonwebtoken')

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { type, productId } = req.body
    
    if (type !== 'visit' && type !== 'view') {
      res.status(400).json({ error: 'Invalid log type' })
      return
    }

    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress

    try {
      const log = await prisma.analyticsLog.create({
        data: {
          type,
          productId: productId ? Number(productId) : null,
          ip: typeof ip === 'string' ? ip : null
        }
      })
      res.status(201).json(log)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
    return
  }

  if (req.method === 'GET') {
    // Require Admin Authorization
    const auth = req.headers.authorization || ''
    const token = auth.split(' ')[1]
    try {
      const secret = process.env.JWT_SECRET || 'dev-secret'
      const payload = jwt.verify(token, secret)
      if (!payload || payload.role !== 'admin') {
        res.status(401).json({ error: 'Unauthorized' })
        return
      }
    } catch (e) {
      res.status(401).json({ error: 'Unauthorized' })
      return
    }

    try {
      // 1. Toplam ziyaret sayısı
      const totalVisits = await prisma.analyticsLog.count({
        where: { type: 'visit' }
      })

      // 2. Bugünün ziyaret sayısı
      const todayStart = new Date()
      todayStart.setHours(0, 0, 0, 0)
      const todayVisits = await prisma.analyticsLog.count({
        where: {
          type: 'visit',
          createdAt: {
            gte: todayStart
          }
        }
      })

      // 3. Kritik Stoktaki Ürün Sayısı (< 10)
      const lowStockCount = await prisma.product.count({
        where: {
          stock: {
            lt: 10
          }
        }
      })

      // 4. En Çok İncelenen Ürünler
      const topViews = await prisma.analyticsLog.groupBy({
        by: ['productId'],
        where: {
          type: 'view',
          productId: {
            not: null
          }
        },
        _count: {
          productId: true
        },
        orderBy: {
          _count: {
            productId: 'desc'
          }
        },
        take: 5
      })

      // Get names of top viewed products
      const topProducts = []
      for (const item of topViews) {
        if (item.productId) {
          const product = await prisma.product.findUnique({
            where: { id: item.productId }
          })
          if (product) {
            topProducts.push({
              id: product.id,
              name: product.name,
              views: item._count.productId,
              price: product.price,
              imageUrl: product.imageUrl
            })
          }
        }
      }

      // 5. Son 7 günlük ziyaret grafiği verileri
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      sevenDaysAgo.setHours(0, 0, 0, 0)

      const recentLogs = await prisma.analyticsLog.findMany({
        where: {
          type: 'visit',
          createdAt: {
            gte: sevenDaysAgo
          }
        },
        select: {
          createdAt: true
        }
      })

      // Group by day of week or date format
      const dailyStats = {}
      for (let i = 6; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const dateStr = d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' })
        dailyStats[dateStr] = 0
      }

      recentLogs.forEach(log => {
        const dateStr = new Date(log.createdAt).toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' })
        if (dailyStats[dateStr] !== undefined) {
          dailyStats[dateStr]++
        }
      })

      const chartData = Object.keys(dailyStats).map(key => ({
        date: key,
        visits: dailyStats[key]
      }))

      res.status(200).json({
        totalVisits,
        todayVisits,
        lowStockCount,
        topProducts,
        chartData
      })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
    return
  }

  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
