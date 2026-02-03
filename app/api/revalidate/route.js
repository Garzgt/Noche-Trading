import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()
    const { path, secret } = body

    // Verify secret token for security
    if (process.env.REVALIDATION_SECRET && secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ error: 'Invalid secret' }, { status: 401 })
    }

    if (!path) {
      return NextResponse.json({ error: 'Path is required' }, { status: 400 })
    }

    // Revalidate the specific path
    revalidatePath(path)

    // Also revalidate related pages
    if (path.startsWith('/products') || path === '/products') {
      revalidatePath('/')
      revalidatePath('/products')
    }

    if (path.startsWith('/delivery') || path === '/delivery-gallery') {
      revalidatePath('/')
      revalidatePath('/delivery-gallery')
    }

    if (path === '/categories' || path.startsWith('/categories')) {
      revalidatePath('/')
      revalidatePath('/products')
    }

    return NextResponse.json({ 
      revalidated: true, 
      path,
      timestamp: Date.now() 
    })
  } catch (error) {
    console.error('Revalidation error:', error)
    return NextResponse.json({ error: 'Failed to revalidate' }, { status: 500 })
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const path = searchParams.get('path') || '/'
  const secret = searchParams.get('secret')

  // Verify secret token for security
  if (process.env.REVALIDATION_SECRET && secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ error: 'Invalid secret' }, { status: 401 })
  }

  // Revalidate the path
  revalidatePath(path)
  
  // Always revalidate homepage too
  if (path !== '/') {
    revalidatePath('/')
  }

  // Revalidate products list if product-related
  if (path.startsWith('/products')) {
    revalidatePath('/products')
  }

  return NextResponse.json({ 
    revalidated: true, 
    path,
    timestamp: Date.now() 
  })
}