"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  content: string;
  role: string;
  createdAt: string;
  character: {
    id: string;
    name: string;
  };
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch("/api/messages");
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteMessage = async (id: string) => {
    try {
      const response = await fetch(`/api/messages/${id}`, { method: "DELETE" });
      if (response.ok) {
        await fetchMessages();
      } else {
        alert("Failed to delete message");
      }
    } catch (error) {
      console.error("Failed to delete message:", error);
      alert("Failed to delete message");
    }
  };

  const deleteAllMessages = async () => {
    if (!window.confirm("Are you sure you want to delete all messages?"))
      return;
    try {
      const response = await fetch("/api/messages/delete-all", {
        method: "DELETE",
      });
      if (response.ok) {
        await fetchMessages();
      } else {
        alert("Failed to delete all messages");
      }
    } catch (error) {
      console.error("Failed to delete all messages:", error);
      alert("Failed to delete all messages");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin - Messages</h1>
        <Button variant="destructive" onClick={deleteAllMessages}>
          Delete All Messages
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Character</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Content</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {messages.map((message) => (
            <TableRow key={message.id}>
              <TableCell>{message.character.name}</TableCell>
              <TableCell>{message.role}</TableCell>
              <TableCell className="max-w-xs truncate">
                {message.content}
              </TableCell>
              <TableCell>
                {new Date(message.createdAt).toLocaleString()}
              </TableCell>
              <TableCell>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Are you sure you want to delete this message?"
                      )
                    )
                      deleteMessage(message.id);
                  }}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
