# CS Mentor

A modern, interactive AI chatbot for teaching Computer Science with beautiful particle animations and AWS Bedrock AI integration.

## Features

- 🎨 **Beautiful Particle Background**: Interactive particles using particles.js
- 💬 **Real-time Chat Interface**: Modern chat UI with glassmorphism effects
- 🤖 **AWS Bedrock Integration**: Powered by Claude 3 Sonnet
- 🎯 **Responsive Design**: Works perfectly on all device sizes
- 🌙 **Dark/Light Mode Support**: Built-in theme support
- ⚡ **Fast & Smooth**: Built with Next.js 14 and React 18
- 🎭 **Modern UI Components**: Using Radix UI and Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Components**: Radix UI
- **Particles**: particles.js CDN
- **AI**: AWS Bedrock with Claude 3 Sonnet
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- AWS Account with Bedrock access

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cs-mentor
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up AWS Bedrock:
   - Create an AWS account
   - Enable Bedrock service in your region
   - Create an IAM user with Bedrock permissions
   - Create a `.env.local` file with your credentials:

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## AWS Bedrock Setup

### 1. Enable Bedrock Service
- Go to AWS Console → Amazon Bedrock
- Enable the service in your preferred region
- Request access to Claude models if needed

### 2. Create IAM User
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "bedrock:InvokeModel",
        "bedrock:InvokeModelWithResponseStream"
      ],
      "Resource": "arn:aws:bedrock:*::foundation-model/anthropic.claude-3-sonnet-20240229-v1:0"
    }
  ]
}
```

### 3. Environment Variables
Create a `.env.local` file in your project root:
```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
```

## Project Structure

```
cs-mentor/
├── app/
│   ├── api/chat/route.ts    # Bedrock API endpoint
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main chatbot page
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── scroll-area.tsx
│   │   └── avatar.tsx
│   └── particles-background.tsx  # Particle animation component
├── lib/
│   └── bedrock-client.ts    # AWS Bedrock client
└── package.json
```

## Customization

### Bedrock Configuration
The AI assistant is configured in `lib/bedrock-client.ts`:
- **Model**: Claude 3 Sonnet (default)
- **System Prompt**: Computer Science tutor and mentor
- **Max Tokens**: 1000
- **Temperature**: Default

### Particles Configuration
The particle effects can be customized in `components/particles-background.tsx`:
- Particle count and size
- Colors and opacity
- Movement speed and patterns
- Interaction behaviors

### Chat Interface
The chat interface is in `app/page.tsx`:
- Message styling
- Avatar appearance
- Loading animations
- Input field behavior

## API Endpoints

### POST /api/chat
Sends messages to AWS Bedrock and returns AI responses.

**Request:**
```json
{
  "messages": [
    {"role": "user", "content": "What is recursion?"},
    {"role": "assistant", "content": "Recursion is a programming concept..."},
    {"role": "user", "content": "Can you give me an example?"}
  ]
}
```

**Response:**
```json
{
  "content": "Here's a simple example of recursion in JavaScript...",
  "usage": {
    "inputTokens": 45,
    "outputTokens": 23
  }
}
```

## Deployment

The project can be deployed to Vercel, Netlify, or any other hosting platform that supports Next.js.

```bash
npm run build
```

**Important**: Set up environment variables in your deployment platform.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License. # CSMentor
