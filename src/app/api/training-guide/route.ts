import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUser, errorResponse, successResponse } from '@/backend/apiHelpers';
import { authService } from '@/backend/container';
import { TRAINING_GUIDE } from '@/data/trainingGuide';
import { TRAINING_GUIDE_AR } from '@/data/trainingGuide.ar';

/**
 * GET /api/training-guide
 * Returns the bilingual Pharmacy Student Training Guide for authenticated students only.
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = getAuthenticatedUser(req);
  if (!auth) {
    return errorResponse('Unauthorized', 401);
  }

  const user = await authService.getUserById(auth.user.userId);
  if (!user) {
    return errorResponse('Unauthorized', 401);
  }

  if (user.accountType !== 'student') {
    return errorResponse('Forbidden: Students only', 403);
  }

  return successResponse(
    {
      guide: {
        en: TRAINING_GUIDE,
        ar: TRAINING_GUIDE_AR,
      },
    },
    200,
    auth.renewedToken
  );
}
