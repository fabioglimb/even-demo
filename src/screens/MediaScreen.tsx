import { useState } from 'react';
import {
  ScreenHeader, SectionHeader, Divider,
  ChatContainer, ChatInput, Calendar,
  FileUpload, VoiceInput, ImageGrid, ImageViewer,
  AudioPlayer,
} from 'even-toolkit/web';
import type { ChatMessage, CalendarEvent } from 'even-toolkit/web';

// ─── Mock Chat Data ─────────────────────────────────────────────

const mockMessages: ChatMessage[] = [
  { id: '1', role: 'system', content: 'Chat started', timestamp: Date.now() - 60000 },
  { id: '2', role: 'user', content: 'What\'s the weather in Milan today?', timestamp: Date.now() - 50000 },
  {
    id: '3',
    role: 'assistant',
    content: 'It\'s currently 18\u00B0C in Milan with partly cloudy skies. Expected high of 22\u00B0C and low of 12\u00B0C.',
    timestamp: Date.now() - 45000,
    thinking: 'Looking up weather data for Milan, Italy using current date. Checking multiple weather APIs for accuracy. The user seems to want a quick summary, not detailed forecast.',
    toolCalls: [
      { name: 'weather_lookup', input: '{"city": "Milan", "country": "IT"}', output: '{"temp": 18, "condition": "partly_cloudy", "high": 22, "low": 12}', status: 'complete' },
    ],
  },
  { id: '4', role: 'user', content: 'Show me the forecast code', timestamp: Date.now() - 30000 },
  {
    id: '5',
    role: 'assistant',
    content: 'Here\'s the forecast fetcher:\n\n```typescript\nasync function getForecast(city: string) {\n  const res = await fetch(`/api/weather?city=${city}`);\n  return res.json();\n}\n```\n\nAnd the diff from the last update:\n\n@@  -1,3 +1,5 @@\n+import { WeatherAPI } from \'./api\';\n+\n async function getForecast(city: string) {\n-  const res = await fetch(`/api/weather?city=${city}`);\n+  const res = await WeatherAPI.get(city);\n   return res.json();\n }',
    timestamp: Date.now() - 25000,
  },
  {
    id: '6',
    role: 'assistant',
    content: 'Running the build now...',
    timestamp: Date.now() - 20000,
    command: 'npm run build',
    toolCalls: [
      { name: 'execute_command', input: 'npm run build', status: 'running' },
    ],
  },
  {
    id: '7',
    role: 'assistant',
    content: 'Build failed due to a type error.',
    timestamp: Date.now() - 15000,
    error: 'TypeError: Property \'forecast\' does not exist on type \'WeatherResponse\'',
  },
];

// ─── Mock Calendar Events ───────────────────────────────────────

const today = new Date();
const mockEvents: CalendarEvent[] = [
  { id: '1', title: 'Team Standup', start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0), end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30), color: 'var(--color-positive)' },
  { id: '2', title: 'Design Review', start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0), end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 15, 0) },
  { id: '3', title: 'Lunch with Alex', start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12, 30), end: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 30), location: 'Caf\u00E9 Roma', color: 'var(--color-accent-warning)' },
  { id: '4', title: 'Sprint Planning', start: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 10, 0), end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 11, 0) },
  { id: '5', title: 'Code Review', start: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 15, 0), end: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 16, 0), color: 'var(--color-negative)' },
];

// ─── Mock Images ────────────────────────────────────────────────

const mockImages = [
  { src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23232323" width="200" height="200"/><text fill="%23fff" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">1</text></svg>'), alt: 'Image 1' },
  { src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%234BB956" width="200" height="200"/><text fill="%23fff" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">2</text></svg>'), alt: 'Image 2' },
  { src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23FF453A" width="200" height="200"/><text fill="%23fff" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">3</text></svg>'), alt: 'Image 3' },
  { src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23FEF991" width="200" height="200"/><text fill="%23232323" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">4</text></svg>'), alt: 'Image 4' },
  { src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%237B7B7B" width="200" height="200"/><text fill="%23fff" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">5</text></svg>'), alt: 'Image 5' },
  { src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect fill="%23E4E4E4" width="200" height="200"/><text fill="%23232323" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="14">6</text></svg>'), alt: 'Image 6' },
];

export function MediaScreen() {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const handleSend = () => {
    if (!chatInput.trim()) return;
    setMessages((prev) => [...prev, {
      id: String(Date.now()),
      role: 'user' as const,
      content: chatInput,
      timestamp: Date.now(),
    }]);
    setChatInput('');
    // Simulate assistant response
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: String(Date.now()),
        role: 'assistant' as const,
        content: 'This is a simulated response from the assistant.',
        timestamp: Date.now(),
      }]);
    }, 1000);
  };

  return (
    <>
      <ScreenHeader title="Media" subtitle="Chat, Calendar, Files, Voice, Images, Audio" />

      {/* Chat */}
      <SectionHeader title="ChatContainer (with sub-components)" />
      <div className="border border-border rounded-[6px] overflow-hidden h-[480px]">
        <ChatContainer
          messages={messages}
          input={<ChatInput value={chatInput} onChange={setChatInput} onSend={handleSend} placeholder="Type a message..." />}
        />
      </div>

      <Divider variant="spaced" />

      {/* Calendar */}
      <SectionHeader title="Calendar" />
      <div className="bg-surface rounded-[6px] p-3">
        <Calendar events={mockEvents} onEventClick={(e) => alert(`${e.title}\n${e.location ?? ''}`)} />
      </div>

      <Divider variant="spaced" />

      {/* FileUpload */}
      <SectionHeader title="FileUpload" />
      <FileUpload onFiles={(files) => console.log('Files:', files)} accept="image/*,.pdf" multiple maxSize={10 * 1024 * 1024} />

      <Divider variant="spaced" />

      {/* VoiceInput */}
      <SectionHeader title="VoiceInput" />
      <VoiceInput onTranscript={(text) => console.log('Transcript:', text)} />

      <Divider variant="spaced" />

      {/* ImageGrid + ImageViewer */}
      <SectionHeader title="ImageGrid + ImageViewer" />
      <ImageGrid images={mockImages} columns={3} onSelect={(i) => setViewerIndex(i)} />
      {viewerIndex !== null && (
        <ImageViewer
          images={mockImages}
          currentIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onNavigate={setViewerIndex}
        />
      )}

      <Divider variant="spaced" />

      {/* AudioPlayer */}
      <SectionHeader title="AudioPlayer" />
      <AudioPlayer src="" title="Sample Track — Even Realities" />
      <p className="text-[11px] tracking-[-0.11px] text-text-muted mt-1">No audio source (UI demo only)</p>
    </>
  );
}
