import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, MoreHorizontal, ArrowUp, Send } from 'lucide-react';
import { AnnouncementItem, StudentThread } from '../data/sharksipzData';

interface MessagesScreenProps {
  threads: StudentThread[];
  announcements: AnnouncementItem[];
  onBack: () => void;
  onSendMessage: (threadId: string, text: string) => void;
  onPostAnnouncement: (title: string, body: string) => void;
}

export function MessagesScreen({
  threads,
  announcements,
  onBack,
  onSendMessage,
  onPostAnnouncement,
}: MessagesScreenProps) {
  const [segment, setSegment] = useState<'students' | 'announcements'>('students');
  const [activeThreadId, setActiveThreadId] = useState(threads[0]?.id || 'thread-maya');
  const [showThreadPicker, setShowThreadPicker] = useState(false);
  const [draft, setDraft] = useState('');
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const activeThread =
    threads.find((t) => t.id === activeThreadId) || threads[0];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeThread?.messages.length, activeThreadId]);

  const handleSubmitReply = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || !activeThread) return;
    onSendMessage(activeThread.id, text);
    setDraft('');
  };

  const handleQuickReply = (replyText: string) => {
    if (!activeThread) return;
    onSendMessage(activeThread.id, replyText);
  };

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) return;
    onPostAnnouncement(annTitle.trim(), annBody.trim());
    setAnnTitle('');
    setAnnBody('');
  };

  return (
    <div className="h-full bg-[#FCF5E8] flex flex-col px-5 pt-3 sm:pt-1.5 pb-3 overflow-hidden">
      {/* Header */}
      <div className="shrink-0">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
            INBOX
          </p>
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to overview"
            className="min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#16467A]/6 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-[24px] h-[24px]" strokeWidth={2.2} />
          </button>
        </div>

        <h1 className="text-[28px] font-extrabold text-[#16467A] leading-[1.12] tracking-[-0.02em] mt-0.5">
          Good conversations.
        </h1>
        <p className="text-[13px] text-[#5B6470] mt-1">sharksipz / business</p>

        {/* Segmented Control */}
        <div className="mt-3.5 p-1 rounded-[16px] bg-[#E4EEF7] grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setSegment('students')}
            className={`h-[38px] rounded-[12px] text-[13px] font-bold transition-all cursor-pointer tabular-nums ${
              segment === 'students'
                ? 'bg-white text-[#16467A] shadow-xs'
                : 'text-[#5B6470] hover:text-[#16467A]'
            }`}
          >
            Students <span className="ml-1">{threads.length}</span>
          </button>
          <button
            type="button"
            onClick={() => setSegment('announcements')}
            className={`h-[38px] rounded-[12px] text-[13px] font-bold transition-all cursor-pointer ${
              segment === 'announcements'
                ? 'bg-white text-[#16467A] shadow-xs'
                : 'text-[#5B6470] hover:text-[#16467A]'
            }`}
          >
            Announcements
          </button>
        </div>
      </div>

      {segment === 'students' && activeThread ? (
        <div className="flex-1 min-h-0 flex flex-col mt-3.5">
          {/* Student Contact Header Card */}
          <div className="relative shrink-0">
            <div className="bg-white rounded-[20px] px-4 py-3.5 shadow-[0_3px_12px_rgba(22,70,122,0.04)] flex items-center justify-between">
              <div>
                <p className="text-[16px] font-extrabold text-[#16467A] leading-tight">
                  {activeThread.studentName}
                </p>
                <p className="text-[12.5px] text-[#5B6470] mt-0.5">
                  {activeThread.verification}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowThreadPicker((v) => !v)}
                aria-label="Switch student conversation"
                className="min-w-[40px] min-h-[40px] -mr-2 flex items-center justify-center rounded-full text-[#16467A] hover:bg-[#E4EEF7] transition-colors cursor-pointer"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {showThreadPicker && (
              <div className="absolute left-0 right-0 top-[68px] z-30 bg-white rounded-[18px] p-1.5 shadow-[0_12px_28px_rgba(22,70,122,0.16)] border border-[#16467A]/10">
                <p className="px-3 py-1 text-[10px] font-bold tracking-[0.06em] text-[#5B6470] uppercase">
                  Student conversations
                </p>
                {threads.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveThreadId(t.id);
                      setShowThreadPicker(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-[12px] flex items-center justify-between text-[13px] cursor-pointer ${
                      t.id === activeThread.id
                        ? 'bg-[#E4EEF7] font-bold text-[#16467A]'
                        : 'text-[#5B6470] hover:bg-[#FCF5E8]'
                    }`}
                  >
                    <span>{t.studentName}</span>
                    <span className="text-[11px]">{t.messages.length} msgs</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Scrollable Message Thread */}
          <div className="flex-1 overflow-y-auto no-scrollbar py-3.5 space-y-3">
            <p className="text-center text-[10.5px] font-semibold tracking-[0.05em] text-[#5B6470] uppercase">
              {activeThread.dateLabel}
            </p>

            {activeThread.messages.map((msg) => (
              <div key={msg.id}>
                {msg.sender === 'student' ? (
                  <div className="bg-white text-[#16467A] rounded-[22px] rounded-tl-[8px] px-4 py-3.5 max-w-[84%] shadow-[0_2px_10px_rgba(22,70,122,0.04)] text-[14px] leading-[1.45]">
                    {msg.text}
                  </div>
                ) : (
                  <div className="flex flex-col items-end">
                    <div className="bg-[#16467A] text-white rounded-[22px] rounded-tr-[8px] px-4 py-3.5 max-w-[86%] text-[14px] leading-[1.45] shadow-[0_4px_14px_rgba(22,70,122,0.14)]">
                      {msg.text}
                    </div>
                    {msg.readReceipt && (
                      <span className="text-[11px] text-[#5B6470] mt-1.5 mr-1 tabular-nums">
                        {msg.readReceipt}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Replies + Composer */}
          <div className="shrink-0 pt-1">
            <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#5B6470] uppercase mb-2">
              QUICK REPLIES
            </p>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-2.5">
              <button
                type="button"
                onClick={() =>
                  handleQuickReply(
                    'We’re open today from 7 am to 8 pm — plenty of window outlets ready!'
                  )
                }
                className="px-3.5 py-2 rounded-full bg-[#E4EEF7] hover:bg-[#D7E5F2] text-[#16467A] text-[12.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Share opening hours
              </button>
              <button
                type="button"
                onClick={() =>
                  handleQuickReply(
                    'Here’s a 20% off first coffee perk for your group — use code 482 916 at the counter!'
                  )
                }
                className="px-3.5 py-2 rounded-full bg-[#E4EEF7] hover:bg-[#D7E5F2] text-[#16467A] text-[12.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Send a coupon
              </button>
            </div>

            <form
              onSubmit={handleSubmitReply}
              className="bg-white rounded-[20px] pl-4 pr-1.5 h-[50px] flex items-center gap-2 shadow-[0_3px_12px_rgba(22,70,122,0.05)] border border-[#16467A]/8"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a friendly reply..."
                aria-label="Type a friendly reply"
                className="flex-1 bg-transparent text-[14px] text-[#16467A] placeholder:text-[#6B737E] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-[12px] bg-[#16467A] hover:bg-[#10355F] text-white flex items-center justify-center shrink-0 active:scale-[0.95] transition-all cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* Announcements Segment */
        <div className="flex-1 min-h-0 flex flex-col mt-3.5 overflow-y-auto no-scrollbar pb-2">
          <form
            onSubmit={handleSendAnnouncement}
            className="bg-white rounded-[22px] p-4 shadow-[0_3px_12px_rgba(22,70,122,0.04)] space-y-2.5 shrink-0"
          >
            <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#16467A] uppercase">
              BROADCAST TO NEARBY STUDENTS
            </p>
            <input
              type="text"
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Headline (e.g., Afternoon study tables open)"
              className="w-full h-[40px] px-3.5 rounded-[12px] bg-[#FCF5E8] text-[13.5px] font-medium text-[#16467A] placeholder:text-[#5B6470]/70 focus:outline-none"
            />
            <textarea
              rows={2}
              value={annBody}
              onChange={(e) => setAnnBody(e.target.value)}
              placeholder="Share fresh pastries, quiet hours, or flash perks..."
              className="w-full p-3 rounded-[12px] bg-[#FCF5E8] text-[13px] text-[#16467A] placeholder:text-[#5B6470]/70 focus:outline-none resize-none"
            />
            <button
              type="submit"
              className="w-full h-[42px] rounded-[14px] bg-[#16467A] text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Post announcement
            </button>
          </form>

          <div className="mt-4 space-y-2.5">
            {announcements.map((ann) => (
              <div
                key={ann.id}
                className="bg-white rounded-[20px] p-4 shadow-[0_2px_10px_rgba(22,70,122,0.04)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[14.5px] font-extrabold text-[#16467A]">
                    {ann.title}
                  </p>
                  <span className="text-[11px] font-semibold text-[#5B6470] whitespace-nowrap">
                    {ann.reach}
                  </span>
                </div>
                <p className="text-[13px] text-[#5B6470] mt-1 leading-snug">
                  {ann.body}
                </p>
                <p className="text-[11px] text-[#5B6470]/80 mt-2">{ann.sentAt}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
