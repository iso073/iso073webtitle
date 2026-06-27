const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main(){
  console.log('Connecting to database...')
  await prisma.$connect()
  
  // Clear existing products to ensure clean seed with new schema field
  console.log('Clearing existing products...')
  await prisma.product.deleteMany()

  console.log('Clearing existing categories...')
  await prisma.category.deleteMany()

  console.log('Seeding initial categories...')
  const initialCategories = ['Unlu Mamüller', 'Temel Gıda', 'Bakliyat', 'Sıvı Yağlar', 'Baharatlar', 'Diğer']
  for (const catName of initialCategories) {
    await prisma.category.create({ data: { name: catName } })
  }

  console.log('Seeding initial products...')
  const items = [
    {
      name: 'Premium Buğday Unu (50kg)',
      description: 'Yüksek protein içeriğine sahip, beyaz renkte, sofistike pişirme yapılan toptan buğday unu',
      price: 2500,
      stock: 120,
      imageUrl: 'https://images.unsplash.com/photo-1585328707215-8255eb7653ef?w=500&h=400&fit=crop',
      category: 'Unlu Mamüller'
    },
    {
      name: 'Toz Şeker (1kg Paket)',
      description: 'Saf ve kristal açık renkte, pişirme ve tatlandırmada kullanılan premium toz şeker',
      price: 45,
      stock: 500,
      imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd33cdc?w=500&h=400&fit=crop',
      category: 'Temel Gıda'
    },
    {
      name: 'Pirinç (20kg)',
      description: 'Uzun taneli, beyaz pirinç. Türk ve Asya mutfağında sıkça kullanılan kaliteli ürün',
      price: 1800,
      stock: 85,
      imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=400&fit=crop',
      category: 'Bakliyat'
    },
    {
      name: 'Zeytinyağı Premium (5L)',
      description: 'Soğuk sıkılmış, ilk pres zeytinyağı. Sağlık ve lezzet için en iyi seçim',
      price: 3500,
      stock: 45,
      imageUrl: 'https://images.unsplash.com/photo-1474921523883-a2de6f6b9f01?w=500&h=400&fit=crop',
      category: 'Sıvı Yağlar'
    },
    {
      name: 'Tarçın Otu (250g)',
      description: 'Doğal, taze ve aromatlı tarçın otu. Tatlı ve tuzlu yemeklerde mükemmel',
      price: 120,
      stock: 200,
      imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd33cdc?w=500&h=400&fit=crop',
      category: 'Baharatlar'
    },
    {
      name: 'Tuz Granülü (25kg)',
      description: 'İyodlu, rafineli tuz. Gıda işletmeleri için ideal paket',
      price: 350,
      stock: 150,
      imageUrl: 'https://images.unsplash.com/photo-1574080320219-553eb213f72d?w=500&h=400&fit=crop',
      category: 'Temel Gıda'
    },
    {
      name: 'Fasulye Çeşidi Karışım (10kg)',
      description: 'Beyaz, kuru ve sağlıklı fasulye. Protein açısından zengin ve besleyici',
      price: 1200,
      stock: 60,
      imageUrl: 'https://images.unsplash.com/photo-1606521553907-3f77b6c8d310?w=500&h=400&fit=crop',
      category: 'Bakliyat'
    },
    {
      name: 'Bulgur Köftelik (20kg)',
      description: 'İnce taneli, kaliteli bulgur. Köfte ve salatalarda kullanım için ideal',
      price: 1600,
      stock: 75,
      imageUrl: 'https://images.unsplash.com/photo-1585328707215-8255eb7653ef?w=500&h=400&fit=crop',
      category: 'Bakliyat'
    }
  ]
  for (const it of items) {
    await prisma.product.create({ data: it })
    console.log('Created', it.name)
  }
}

main()
  .catch(e => { console.error('Seed error:', e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect(); console.log('Disconnected') })

