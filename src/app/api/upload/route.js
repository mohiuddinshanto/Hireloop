import { NextResponse } from 'next/server'
import { getUserSession } from '@/lib/core/session'

export async function POST(request) {
  try {
    const user = await getUserSession()
    if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })

    const { image } = await request.json()
    if (!image) {
      return NextResponse.json({ message: 'No image data provided' }, { status: 400 })
    }
    const imgbbKey = process.env.IMGBB_API_KEY
    if (!imgbbKey) {
      return NextResponse.json({ message: 'Image upload not configured' }, { status: 500 })
    }
    const formData = new URLSearchParams()
    formData.append('image', image)
    formData.append('key', imgbbKey)
    const response = await fetch('https://api.imgbb.com/1/upload', {
      method: 'POST',
      body: formData
    })
    const data = await response.json()
    if (data.success) {
      return NextResponse.json({ url: data.data.url })
    }
    return NextResponse.json({ message: 'Upload failed' }, { status: 400 })
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}
