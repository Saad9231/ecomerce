import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    
    // Default Owner credentials for AR LUXE Admin
    if (email === 'admin@arluxe.pk' && password === 'arluxe2026') {
      const user = {
        id: 'admin_1',
        name: 'AR LUXE Owner',
        email: 'admin@arluxe.pk',
        role: 'owner'
      };
      // Simulated JWT token
      const token = `arluxe_jwt_${Date.now()}_${Buffer.from(JSON.stringify(user)).toString('base64')}`;
      return NextResponse.json({ success: true, user, token });
    }
    
    return NextResponse.json({ success: false, error: 'Invalid email or password' }, { status: 401 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
