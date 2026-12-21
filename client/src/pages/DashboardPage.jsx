import { useEffect, useMemo, useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import Avatar from "../components/Avatar";
import Icon from "../components/Icons";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const {
    users,
    chats,
    selectedUserId,
    setSelectedUserId,
    sendMessage,
    loading,
    conversationId,
  } = useChat();
  const { user } = useAuth();

  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [pendingMessages, setPendingMessages] = useState([]);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const messagesContainerRef = useRef(null);
  const pendingMessageCountRef = useRef(0);

  const selectedUser = users.find((user) => user._id === selectedUserId);
  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(search.toLowerCase()),
  );

  const messages = useMemo(() => {
    if (!conversationId) return [];

    const conversationMessages = chats.filter(
      (message) => message.conversationId === conversationId,
    );
    const messageIds = new Set(
      conversationMessages.map((message) => String(message._id)),
    );
    const pendingForConversation = pendingMessages.filter(
      (message) =>
        message.conversationId === conversationId &&
        !messageIds.has(String(message._id)),
    );

    return [...conversationMessages, ...pendingForConversation];
  }, [chats, conversationId, pendingMessages]);

  useEffect(() => {
    const messagesContainer = messagesContainerRef.current;
    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !conversationId) return;

    const pendingId = `pending-${Date.now()}-${pendingMessageCountRef.current++}`;
    setPendingMessages((current) => [
      ...current,
      {
        _id: pendingId,
        conversationId,
        senderId: user.id,
        text,
        createdAt: new Date().toISOString(),
        deliveryStatus: "pending",
      },
    ]);
    setDraft("");

    try {
      await sendMessage(text);
      setPendingMessages((current) =>
        current.filter((message) => message._id !== pendingId),
      );
    } catch {
      setPendingMessages((current) =>
        current.map((message) =>
          message._id === pendingId
            ? { ...message, deliveryStatus: "failed" }
            : message,
        ),
      );
    }
  };

  const chooseUser = (id) => {
    setSelectedUserId(id);
    setMobileChatOpen(true);
  };

  const fmt = (date) => {
    const d = new Date(date);
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${min}`;
  };

  return (
      <DashboardLayout>
        <div className="grid  h-full min-h-0 md:grid-cols-[310px_minmax(0,1fr)] xl:grid-cols-[350px_minmax(0,1fr)]">
          <section
          className={`${mobileChatOpen ? "hidden md:flex" : "flex"} min-h-0 flex-col border-r border-slate-100 bg-white`}
        >
          <div className="px-5 pb-4 pt-6 sm:px-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-500">
                  Orbit
                </p>
                <h1 className="mt-1 text-2xl font-bold">Messages</h1>
              </div>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-100"
                title="New chat"
              >
                <Icon name="plus" />
              </button>
            </div>
            <label className="mt-5 flex h-11 items-center gap-3 rounded-xl bg-slate-50 px-4 text-slate-400">
              <Icon name="search" className="h-4 w-4" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                placeholder="Search conversations"
              />
            </label>
          </div>

          {/* list of users card panel  */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4">
            {loading ? (
              <p className="px-4 py-6 text-sm text-slate-400">
                Loading conversations...
              </p>
            ) : (
              filteredUsers.map((user) => {
                const lastMessage = chats[user._id]?.at(-1);
                return (
                  <button
                    type="button"
                    key={user._id}
                    onClick={() => chooseUser(user._id)}
                    className={`mb-1 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${selectedUserId === user._id ? "bg-violet-50" : "hover:bg-slate-50"}`}
                  >
                    <Avatar name={user.username} status={user.status} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-bold">
                          {user.username}
                        </p>
                        <span className="shrink-0 text-[10px] text-slate-400">
                          {lastMessage?.time}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-500">
                        {lastMessage?.text || "Start a conversation"}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </section>

        <section
          className={`${mobileChatOpen ? "flex" : "hidden md:flex"} min-h-0 flex-col bg-[#efeae2]`}
        >
          {selectedUser ? (
            <>
              <header className="flex h-[72px] shrink-0 items-center gap-3 border-b border-slate-200 bg-[#f0f2f5] px-4 sm:px-7">
                <button
                  type="button"
                  onClick={() => setMobileChatOpen(false)}
                  className="mr-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 md:hidden"
                  aria-label="Back to conversations"
                >
                  ←
                </button>
                <Avatar
                  name={selectedUser.username}
                  status={selectedUser.status}
                />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-sm font-bold">
                    {selectedUser.username}
                  </h2>
                  <p className="mt-0.5 text-xs capitalize text-emerald-500">
                    {selectedUser.status}
                  </p>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    className="chat-action hidden sm:flex"
                    title="Start video call"
                  >
                    <Icon name="video" />
                  </button>
                  <button
                    type="button"
                    className="chat-action flex"
                    title="Start phone call"
                  >
                    <Icon name="phone" />
                  </button>
                  <button
                    type="button"
                    className="chat-action flex"
                    title="More options"
                  >
                    <Icon name="more" />
                  </button>
                </div>
              </header>

              {/* message Area */}
              <div
                ref={messagesContainerRef}
                className="chat-wallpaper min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-8"
              >
                <div className="mx-auto max-w-3xl space-y-3">
                  <p className="mx-auto mb-6 w-fit rounded-lg bg-white/90 px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm">
                    Today
                  </p>
                  {messages.map((message) => {
                    const mine = message.senderId === user.id;
                    const deliveryStatus =
                      message.deliveryStatus ||
                      (message.read ? "read" : "sent");
                    console.log(deliveryStatus, message.read);

                    return (
                      <div
                        key={message._id}
                        className={`flex items-end gap-2 ${mine ? "justify-end" : "justify-start"}`}
                      >
                        {!mine && (
                          <Avatar name={selectedUser.username} size="sm" />
                        )}
                        <div
                          className={`max-w-[78%] sm:max-w-[65%] ${mine ? "items-end" : "items-start"} flex flex-col`}
                        >
                          <div
                            className={`rounded-2xl px-3.5 py-2 text-sm leading-[1.45] shadow-sm ${mine ? "rounded-br-[5px] bg-[#d9fdd3] text-slate-800" : "rounded-bl-[5px] bg-white text-slate-800"}`}
                          >
                            {message.text}
                            <span
                              className={`ml-3 inline-block whitespace-nowrap align-baseline text-[10px] ${mine ? "text-slate-500" : "text-slate-400"}`}
                            >
                              {fmt(message.createdAt)}
                              {mine && (
                                <span
                                  className={`ml-1 font-semibold tracking-[-0.12em] ${
                                    deliveryStatus === "failed"
                                      ? "text-rose-500"
                                      : deliveryStatus === "pending"
                                        ? "text-slate-400"
                                        : deliveryStatus === "read"
                                          ? "text-sky-500"
                                          : "text-slate-500"
                                  }`}
                                  aria-label={
                                    deliveryStatus === "failed"
                                      ? "Message not sent"
                                      : deliveryStatus === "pending"
                                        ? "Sending message"
                                        : deliveryStatus === "read"
                                          ? "Message read"
                                          : "Message sent"
                                  }
                                  title={
                                    deliveryStatus === "failed"
                                      ? "Message not sent"
                                      : deliveryStatus === "pending"
                                        ? "Sending"
                                        : deliveryStatus === "read"
                                          ? "Read"
                                          : "Sent"
                                  }
                                >
                                  {deliveryStatus === "pending" ||
                                  deliveryStatus === "failed"
                                    ? "✓"
                                    : "✓✓"}
                                </span>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* input message and send button  */}
              <form
                onSubmit={handleSubmit}
                className="shrink-0 border-t border-slate-200 bg-[#f0f2f5] px-3 py-3 sm:px-6 md:pb-4"
              >
                <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-[#00a884]/20">
                  <button
                    type="button"
                    className="flex h-9 w-9 shrink-0 items-center justify-center text-slate-500 hover:text-slate-700"
                    title="Add attachment"
                  >
                    <Icon name="paperclip" className="h-5 w-5" />
                  </button>
                  <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent px-1 text-sm text-slate-800 outline-none placeholder:text-slate-500"
                    placeholder={`Message ${selectedUser.username}`}
                  />
                  <button
                    type="button"
                    className="hidden h-9 w-9 shrink-0 items-center justify-center text-slate-500 hover:text-slate-700 sm:flex"
                    title="Add emoji"
                  >
                    <Icon name="smile" className="h-5 w-5" />
                  </button>
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00a884] text-white hover:bg-[#008f72] disabled:cursor-not-allowed disabled:bg-slate-300"
                    title="Send message"
                  >
                    <Icon name="send" className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              Select a conversation
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
