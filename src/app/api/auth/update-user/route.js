import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'

export async function POST(request) {
  try {
    const { name } = await request.json()
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }
    await auth.api.updateUser({
      body: { name },
      headers: await headers(),
    })
    return NextResponse.json({ message: 'Profile updated' })
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}
