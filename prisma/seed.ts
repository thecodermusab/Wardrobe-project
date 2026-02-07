import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data (in reverse dependency order)
  await prisma.aIRecommendation.deleteMany();
  await prisma.outfitItem.deleteMany();
  await prisma.outfit.deleteMany();
  await prisma.wardrobeItem.deleteMany();
  await prisma.shoppingListItem.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.user.deleteMany();

  // Create default user (single-user architecture)
  const user = await prisma.user.create({
    data: {
      name: 'Default User',
      email: 'user@wardrobe.local',
    },
  });

  console.log('✓ Created user:', user.email);

  // Create sample wardrobe items (10 items across categories)
  const wardrobeItems = await prisma.wardrobeItem.createMany({
    data: [
      {
        userId: user.id,
        name: 'White Cotton T-Shirt',
        category: 'TOPS',
        color: 'WHITE',
        brand: 'Uniqlo',
        size: 'M',
        season: 'ALL_SEASON',
        purchasePrice: 19.99,
        tags: ['casual', 'basic'],
        wearCount: 15,
        isFavorite: true,
      },
      {
        userId: user.id,
        name: 'Blue Denim Jeans',
        category: 'BOTTOMS',
        color: 'BLUE',
        brand: 'Levi\'s',
        size: 'M',
        season: 'ALL_SEASON',
        purchasePrice: 89.99,
        tags: ['denim', 'casual'],
        wearCount: 25,
        isFavorite: true,
      },
      {
        userId: user.id,
        name: 'Black Leather Jacket',
        category: 'OUTERWEAR',
        color: 'BLACK',
        brand: 'AllSaints',
        size: 'M',
        season: 'FALL',
        purchasePrice: 299.99,
        tags: ['leather', 'edgy'],
        wearCount: 8,
        isFavorite: true,
      },
      {
        userId: user.id,
        name: 'Floral Summer Dress',
        category: 'DRESSES',
        color: 'MULTICOLOR',
        season: 'SUMMER',
        purchasePrice: 65.00,
        tags: ['floral', 'feminine'],
        wearCount: 3,
      },
      {
        userId: user.id,
        name: 'White Sneakers',
        category: 'SHOES',
        color: 'WHITE',
        brand: 'Adidas',
        size: 'M',
        season: 'ALL_SEASON',
        purchasePrice: 85.00,
        tags: ['casual', 'sporty'],
        wearCount: 30,
        isFavorite: true,
      },
    ],
  });

  console.log('✓ Created', wardrobeItems.count, 'wardrobe items');

  // Get created items for outfit creation
  const items = await prisma.wardrobeItem.findMany({
    where: { userId: user.id },
  });

  // Create sample outfit
  const outfit = await prisma.outfit.create({
    data: {
      userId: user.id,
      name: 'Casual Weekend',
      occasion: 'Casual',
      season: 'ALL_SEASON',
      items: {
        create: [
          { wardrobeItemId: items[0].id, position: 1 }, // White T-Shirt
          { wardrobeItemId: items[1].id, position: 2 }, // Blue Jeans
          { wardrobeItemId: items[4].id, position: 3 }, // White Sneakers
        ],
      },
    },
  });

  console.log('✓ Created outfit:', outfit.name);

  // Create sample shopping list items
  const shoppingItems = await prisma.shoppingListItem.createMany({
    data: [
      {
        userId: user.id,
        name: 'Black Ankle Boots',
        category: 'CLOTHING',
        priority: 'HIGH',
        estimatedPrice: 120.00,
        store: 'Nordstrom',
        notes: 'Need for fall season',
      },
      {
        userId: user.id,
        name: 'Wool Scarf',
        category: 'SEASONAL',
        priority: 'MEDIUM',
        estimatedPrice: 45.00,
        notes: 'Winter accessory',
      },
      {
        userId: user.id,
        name: 'Workout Leggings',
        category: 'CLOTHING',
        priority: 'LOW',
        estimatedPrice: 35.00,
        isPurchased: true,
        actualPrice: 32.00,
        purchasedAt: new Date('2024-01-15'),
        addedToWardrobe: false,
      },
    ],
  });

  console.log('✓ Created', shoppingItems.count, 'shopping items');

  // Create sample subscriptions
  const subscriptions = await prisma.subscription.createMany({
    data: [
      {
        userId: user.id,
        name: 'Spotify Premium',
        category: 'STREAMING',
        status: 'ACTIVE',
        amount: 10.99,
        billingCycle: 'MONTHLY',
        billingDate: 15,
        nextPaymentDate: new Date('2024-02-15'),
      },
      {
        userId: user.id,
        name: 'Planet Fitness',
        category: 'FITNESS',
        status: 'ACTIVE',
        amount: 24.99,
        billingCycle: 'MONTHLY',
        billingDate: 1,
        nextPaymentDate: new Date('2024-02-01'),
      },
      {
        userId: user.id,
        name: 'Adobe Creative Cloud',
        category: 'SOFTWARE',
        status: 'ACTIVE',
        amount: 54.99,
        billingCycle: 'MONTHLY',
        billingDate: 10,
        nextPaymentDate: new Date('2024-02-10'),
      },
    ],
  });

  console.log('✓ Created', subscriptions.count, 'subscriptions');
  console.log('🌱 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
