import prisma from '../../lib/prisma';

export async function createAuditLog(params: {
  userId?: string | null;
  businessId?: string | null;
  action: string;
  entityType: string;
  entityId: string;
  metadataJson?: Record<string, any>;
}) {
  try {
    let validUserId = params.userId;
    if (validUserId) {
      // Validate that the user actually exists to satisfy foreign key constraint
      const userExists = await prisma.sLUser.findUnique({
        where: { id: validUserId },
        select: { id: true },
      });
      if (!userExists) {
        validUserId = null;
      }
    }

    return await prisma.sLAuditLog.create({
      data: {
        userId: validUserId,
        businessId: params.businessId,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId,
        metadataJson: params.metadataJson,
      },
    });
  } catch (err) {
    console.error('Audit log creation failed (non-blocking):', err);
    return null;
  }
}
