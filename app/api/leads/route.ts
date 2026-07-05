import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic server-side guard.
    if (!body?.name || !body?.email) {
      return NextResponse.json(
        { ok: false, error: 'Name and email are required.' },
        { status: 400 }
      );
    }

    // Mock persistence — in production this would write to a CRM / database
    // or trigger an email to the sales team.
    console.log('[RHT] New lead received:', {
      receivedAt: new Date().toISOString(),
      ...body,
    });

    return NextResponse.json({
      ok: true,
      message: 'Thank you. A specialist will reach out within 24 hours.',
    });
  } catch (err) {
    console.error('[RHT] Lead submission error:', err);
    return NextResponse.json(
      { ok: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
