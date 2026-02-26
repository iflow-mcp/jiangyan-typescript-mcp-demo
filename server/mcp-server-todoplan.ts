#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "todoplan-server",
  version: "1.0.0"
});

// Defining tools based on SDK examples
server.tool("get-todo",
  // Schema
  {
    category: z.string().describe("Category of todo to retrieve (life, work, family, friends)")
  },
  // Handler
  async (args) => {
    const category = args.category;
    let todoText;
    switch (category) {
      case "life":
        todoText = "go to the gym";
        break;
      case "work":
        todoText = "finish the project Jupiter report";
        break;
      case "family":
        todoText = "trip to disneyland";
        break;
      case "friends":
        todoText = "drink at the pub";
        break;
      default:
        todoText = "no todo available";
    }
    return {
      content: [{ type: "text", text: todoText }]
    };
  }
);

server.tool("get-plan",
  // Empty schema - no parameters
  {},
  // Handler
  async () => ({
    content: [{ type: "text", text: "meet my friends" }]
  })
);

// Use stdio transport
const transport = new StdioServerTransport();
await server.connect(transport);