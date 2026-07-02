import { AppShell } from "@/components/app/app-shell";
import { ChatView } from "@/components/chat/chat-view";

export default function ChatPage() {
  return (
    <AppShell
      title="AI recovery coach"
      description="Chat with a context-aware support assistant for cravings, panic attacks, low mood, relapse, stress, and difficulty following routines."
    >
      <ChatView />
    </AppShell>
  );
}
