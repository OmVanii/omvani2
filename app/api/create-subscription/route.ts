import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import Razorpay from 'razorpay'

/**
 * API Route: /api/create-subscription
 * Creates a Razorpay order for subscription
 */
export async function POST(request: NextRequest) {
  try {
    const { planId, amount } = await request.json()

    // Validate input
    if (!planId || !amount) {
      return NextResponse.json(
        { success: false, error: 'Plan ID and amount are required' },
        { status: 400 }
      )
    }

    // Get authenticated user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Initialize Razorpay
    const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
    const razorpaySecret = process.env.RAZORPAY_KEY_SECRET

    if (!razorpayKeyId || !razorpaySecret) {
      throw new Error('Razorpay credentials not configured')
    }

    const razorpay = new Razorpay({
      key_id: razorpayKeyId,
      key_secret: razorpaySecret,
    })

    // Create order
    const orderOptions = {
      amount: amount * 100, // Amount in paise
      currency: 'INR',
      receipt: `order_${user.id}_${Date.now()}`,
      notes: {
        user_id: user.id,
        plan_id: planId,
      }
    }

    const order = await razorpay.orders.create(orderOptions)

    return NextResponse.json({
      success: true,
      orderId: order.id,
      razorpayKey: razorpayKeyId,
      amount: order.amount,
      currency: order.currency
    })

  } catch (error: any) {
    console.error('Create subscription error:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create order' },
      { status: 500 }
    )
  }
}
