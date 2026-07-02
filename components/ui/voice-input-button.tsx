"use client";

import { useEffect } from "react";
import { Mic, MicOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useVoiceInput } from "@/hooks/use-voice-input";

export function VoiceInputButton({
  onTranscript
}: {
  onTranscript?: (value: string) => void;
}) {
  const { supported, listening, transcript, startListening } = useVoiceInput();

  useEffect(() => {
    if (transcript && onTranscript) {
      onTranscript(transcript);
    }
  }, [transcript, onTranscript]);

  if (!supported) return null;

  return (
    <Button type="button" variant="secondary" onClick={startListening}>
      {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      {listening ? "Listening..." : "Voice input"}
    </Button>
  );
}
