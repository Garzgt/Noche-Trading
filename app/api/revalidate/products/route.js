import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

export async function POST(request) {
  try {
    const body = await request.json()
    const { path = '/products', secret } = body

    // Verify secret in production
    if (process.env.NODE_ENV === 'production' && secret !== process.env.REVALIDATE_SECRET) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    // Revalidate the specific path or all product-related paths
    const pathsToRevalidate = [
      '/products',
      '/products/category',
      '/',
    ]

    for (const pathToRevalidate of pathsToRevalidate) {
      revalidatePath(pathToRevalidate)
    }

    console.log('🔄 Revalidated paths after product change:', pathsToRevalidate)

    return NextResponse.json({ 
      revalidated: true, 
      paths: pathsToRevalidate,
      timestamp: new Date().toISOString() 
    })
  } catch (error) {
    console.error('Error revalidating:', error)
    return NextResponse.json(
      { message: 'Error revalidating', error: error.message },
      { status: 500 }
    )
  }
}

// Also support GET for webhooks
export async function GET(request) {
  const url = new URL(request.url)
  const secret = url.searchParams.get('secret')
  
  return POST(
    new Request(request.url, {
      method: 'POST',
      body: JSON.stringify({ secret }),
      headers: { 'Content-Type': 'application/json' }
    })
  )
}