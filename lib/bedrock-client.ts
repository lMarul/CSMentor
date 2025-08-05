import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime"

// Initialize the Bedrock client
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
})

export interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export interface BedrockResponse {
  content: string
  usage?: {
    inputTokens: number
    outputTokens: number
  }
}

export class BedrockChatClient {
  private modelId: string
  private systemPrompt: string

  constructor(modelId: string = "anthropic.claude-3-sonnet-20240229-v1:0", systemPrompt?: string) {
    this.modelId = modelId
    this.systemPrompt = systemPrompt || "You are CS Mentor, an expert Computer Science tutor and mentor. You help students learn programming concepts, algorithms, data structures, software engineering principles, and computer science fundamentals. You provide clear explanations, practical examples, and encourage problem-solving thinking. Be patient, encouraging, and adapt your explanations to the student's level. Use code examples when helpful and explain both the 'what' and 'why' behind concepts."
  }

  async sendMessage(messages: ChatMessage[]): Promise<BedrockResponse> {
    // Check if AWS credentials are available
    if (!process.env.AWS_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID === 'your_access_key_here') {
      // Demo mode - return simulated responses
      return this.getDemoResponse(messages)
    }

    try {
      // Format messages for Claude
      const formattedMessages = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }))

      // Create the request body for Claude
      const requestBody = {
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 1000,
        messages: formattedMessages,
        system: this.systemPrompt,
      }

      const command = new InvokeModelCommand({
        modelId: this.modelId,
        contentType: "application/json",
        body: JSON.stringify(requestBody),
      })

      const response = await bedrockClient.send(command)
      
      if (!response.body) {
        throw new Error("No response body received from Bedrock")
      }

      const responseText = new TextDecoder().decode(response.body)
      const responseData = JSON.parse(responseText)

      return {
        content: responseData.content[0].text,
        usage: responseData.usage ? {
          inputTokens: responseData.usage.input_tokens,
          outputTokens: responseData.usage.output_tokens,
        } : undefined,
      }
    } catch (error) {
      console.error("Bedrock API Error:", error)
      throw new Error(`Failed to get response from Bedrock: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  // Demo responses for testing without AWS
  private getDemoResponse(messages: ChatMessage[]): BedrockResponse {
    const lastMessage = messages[messages.length - 1]?.content.toLowerCase() || ''
    
    const responses = {
      'hello': "Hello! I'm CS Mentor, your AI tutor for Computer Science. I can help you learn programming concepts, algorithms, data structures, and software engineering principles. What would you like to learn about today?",
      'recursion': "Recursion is a programming concept where a function calls itself. It's like a Russian doll - a function that contains a smaller version of itself. Here's a simple example in JavaScript:\n\n```javascript\nfunction factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\n```\n\nThis function calculates the factorial of a number using recursion. The base case (n <= 1) stops the recursion, while the recursive case calls the function with a smaller value.",
      'algorithm': "Algorithms are step-by-step procedures for solving problems. Think of them as recipes for computers! There are many types:\n\n• **Sorting algorithms** (Bubble Sort, Quick Sort, Merge Sort)\n• **Searching algorithms** (Linear Search, Binary Search)\n• **Graph algorithms** (Dijkstra's, BFS, DFS)\n\nWould you like to learn about a specific algorithm?",
      'data structure': "Data structures are ways of organizing and storing data. Common ones include:\n\n• **Arrays** - Fixed-size collections\n• **Linked Lists** - Connected nodes\n• **Stacks** - LIFO (Last In, First Out)\n• **Queues** - FIFO (First In, First Out)\n• **Trees** - Hierarchical structures\n• **Graphs** - Connected nodes\n\nWhich data structure interests you?",
      'default': "I'm here to help you learn Computer Science! I can explain programming concepts, algorithms, data structures, and software engineering principles. What specific topic would you like to explore? You can ask me about recursion, algorithms, data structures, programming languages, or any CS concept."
    }

    let response = responses.default
    for (const [key, value] of Object.entries(responses)) {
      if (lastMessage.includes(key)) {
        response = value
        break
      }
    }

    return {
      content: response,
      usage: {
        inputTokens: lastMessage.length,
        outputTokens: response.length
      }
    }
  }

  // Method to handle streaming responses (if needed)
  async sendMessageStream(messages: ChatMessage[], onChunk: (chunk: string) => void): Promise<void> {
    // Implementation for streaming responses
    // This would use Bedrock's streaming API
    throw new Error("Streaming not implemented yet")
  }
}

// Export a default instance
export const bedrockChat = new BedrockChatClient() 