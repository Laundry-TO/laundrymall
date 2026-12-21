import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // 1. Verify this request actually came from Medusa or Sanity
    const secret = request.headers.get('x-medusa-signature') || request.headers.get('x-revalidate-secret');
    const expectedSecret = process.env.MEDUSA_WEBHOOK_SECRET || process.env.REVALIDATE_SECRET;
    
    if (expectedSecret && secret !== expectedSecret) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = await request.json().catch(() => ({}));
    
    // 2. Revalidate catalog, SEO metadata, and blog routes
    revalidateTag('sanity', 'max');
    revalidatePath('/');
    revalidatePath('/products');
    revalidatePath('/products/[id]', 'page');
    revalidatePath('/blog');
    revalidatePath('/blog/[slug]', 'page');
    revalidatePath('/about');
    revalidatePath('/contact');
    revalidatePath('/faq');
    revalidatePath('/sitemap.xml');

    console.log(`✅ Cache invalidated successfully. Triggered by Medusa Event: ${payload.type || 'Manual'}`);

    return NextResponse.json({ revalidated: true, now: Date.now() });
  } catch (err) {
    return NextResponse.json({ message: 'Error revalidating cache' }, { status: 500 });
  }
}
