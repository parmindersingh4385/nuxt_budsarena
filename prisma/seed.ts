import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../app/generated/prisma/client';

const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! })
});

const brands = [
    { name: 'Realme', slug: 'realme' },
    { name: 'OnePlus', slug: 'oneplus' },
    { name: 'boAt', slug: 'boat' },
    { name: 'JBL', slug: 'jbl' },
    { name: 'Sony', slug: 'sony' },
    { name: 'Samsung', slug: 'samsung' },
    { name: 'Noise', slug: 'noise' },
    { name: 'Nothing', slug: 'nothing' },
    { name: 'Oppo', slug: 'oppo' },
    { name: 'Vivo', slug: 'vivo' },
    { name: 'Apple', slug: 'apple' },
    { name: 'Xiaomi', slug: 'xiaomi' },
    { name: 'Blaupunkt', slug: 'blaupunkt' },
    { name: 'Bose', slug: 'bose' },
    { name: 'Skullcandy', slug: 'skullcandy' },
    { name: 'Goboult', slug: 'goboult' },
    { name: 'Mivi', slug: 'mivi' },
    { name: 'Marshall', slug: 'marshall' }
];

async function main() {
    for (const b of brands) {
        const data = { name: b.name, logoUrl: `/images/brands/${b.slug}.png` };
        await prisma.brand.upsert({
            where: { slug: b.slug },
            update: data,
            create: { ...data, slug: b.slug }
        });
    }
    console.log(`Seeded ${brands.length} brands`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());
