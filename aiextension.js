// ai-extension.js
(function(Scratch) {
  'use strict';

  class AIExtension {
    constructor() {
      // Put your API URL and key here
      this.API_URL = 'https://your-ai-endpoint.example.com/ask';
      this.API_KEY = 'YOUR_API_KEY_HERE'; // or null if not needed
    }

    getInfo() {
      return {
        id: 'aiChat',
        name: 'AI Chat',
        color1: '#6c5ce7',
        color2: '#a29bfe',
        blocks: [
          {
            opcode: 'askAI',
            blockType: Scratch.BlockType.REPORTER,
            text: 'ask AI [TEXT]',
            arguments: {
              TEXT: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: 'Hello!'
              }
            }
          }
        ]
      };
    }

    async askAI(args) {
      const prompt = String(args.TEXT || '');

      try {
        const res = await fetch(this.API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(this.API_KEY ? { 'Authorization': `Bearer ${this.API_KEY}` } : {})
          },
          body: JSON.stringify({ prompt })
        });

        if (!res.ok) {
          return `Error: ${res.status}`;
        }

        const data = await res.json();

        // Expecting something like: { reply: "text here" }
        if (data && typeof data.reply === 'string') {
          return data.reply;
        } else {
          return 'AI: invalid response format';
        }
      } catch (e) {
        return 'AI error: ' + e.message;
      }
    }
  }

  Scratch.extensions.register(new AIExtension());
})(Scratch);
