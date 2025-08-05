import { NextRequest, NextResponse } from 'next/server'
import { bedrockChat, ChatMessage } from '@/lib/bedrock-client'

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      )
    }

    // Validate message format
    const validMessages: ChatMessage[] = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content
    }))

    // Get response from Bedrock
    const response = await bedrockChat.sendMessage(validMessages)

    return NextResponse.json({
      content: response.content,
      usage: response.usage,
    })

  } catch (error) {
    console.error('Chat API Error:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to get response from AI',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
} 