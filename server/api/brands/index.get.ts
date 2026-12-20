import { prisma } from '../../utils/db';

export default defineEventHandler(async () => {
    try {
        const brands = await prisma.brand.findMany({
            where: {
                isActive: true
            },
            include: {
                _count: {
                    select: {
                        earbuds: {
                            where: {
                                isActive: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                name: 'asc'
            }
        });

        return {
            success: true,
            data: brands
        };
    } catch (error) {
        console.error('Failed to fetch brands:', error);

        throw createError({
            statusCode: 500,
            statusMessage: 'Unable to fetch brands'
        });
    }
});
