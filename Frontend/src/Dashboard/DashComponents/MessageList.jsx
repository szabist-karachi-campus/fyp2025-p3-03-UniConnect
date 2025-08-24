import React, { useState, useEffect } from "react";
import { FaUser, FaSearch, FaFilter, FaCircle } from "react-icons/fa";
import MessageReply from "./MessageReply";

const groupMessagesByConversation = (messages) => {
  const grouped = {};

  messages.forEach((msg) => {
    const partner = msg.isSentByMe ? msg.recipient : msg.sender;

    const key = partner.id;

    if (!grouped[key]) {
      grouped[key] = {
        partnerId: partner.id,
        partnerName: partner.name,
        messages: [],
      };
    }

    grouped[key].messages.push(msg);
  });

  // Optional: sort messages by time
  Object.values(grouped).forEach((thread) => {
    thread.messages.sort(
      (a, b) => new Date(a.timestamp) - new Date(b.timestamp)
    );
  });

  return Object.values(grouped);
};

const MessageList = ({ messages, onReply, onMarkRead, onDelete }) => {
  const [expandedThreads, setExpandedThreads] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all"); // all, unread, sent, received

  // Filter messages based on search and filter settings
  const filteredMessages = messages.filter((msg) => {
    // Search filter
    const searchMatch =
      msg.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.sender.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.recipient.name.toLowerCase().includes(searchTerm.toLowerCase());

    // Type filter
    let typeMatch = true;
    if (filterType === "unread") typeMatch = !msg.isRead && !msg.isSentByMe;
    else if (filterType === "sent") typeMatch = msg.isSentByMe;
    else if (filterType === "received") typeMatch = !msg.isSentByMe;

    return searchMatch && typeMatch;
  });

  // Group messages by conversation
  const conversations = groupMessagesByConversation(filteredMessages);

  return (
    <div className="space-y-4">
      {/* Search and filter controls */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex-1 relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search messages..."
            className="w-full pl-10 pr-3 py-2 border rounded-md"
          />
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
        </div>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border rounded-md px-3 py-2"
        >
          <option value="all">All Messages</option>
          <option value="unread">Unread</option>
          <option value="sent">Sent</option>
          <option value="received">Received</option>
        </select>
      </div>

      {/* Message threads */}
      {conversations.length > 0 ? (
        conversations.map((conversation) => (
          <ConversationThread
            key={conversation.partnerId}
            conversation={conversation}
            expandedThreads={expandedThreads}
            setExpandedThreads={setExpandedThreads}
            onReply={onReply}
            onMarkRead={onMarkRead}
            onDelete={onDelete}
          />
        ))
      ) : (
        <div className="text-center py-8 text-gray-500">No messages found</div>
      )}
    </div>
  );
};

// Helper component for conversation threads
const ConversationThread = ({
  conversation,
  expandedThreads,
  setExpandedThreads,
  onReply,
  onMarkRead,
  onDelete,
}) => {
  const isExpanded = expandedThreads[conversation.partnerId] || false;
  const latestMessage = conversation.messages[conversation.messages.length - 1];

  const toggleThread = () => {
    setExpandedThreads((prev) => ({
      ...prev,
      [conversation.partnerId]: !prev[conversation.partnerId],
    }));

    // Mark all messages as read when expanding
    if (!isExpanded) {
      conversation.messages.forEach((msg) => {
        if (!msg.isRead && !msg.isSentByMe) {
          onMarkRead(msg.id);
        }
      });
    }
  };

  const hasUnread = conversation.messages.some(
    (msg) => !msg.isRead && !msg.isSentByMe
  );

  return (
    <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
      {/* Conversation header */}
      <div className={`p-4 ${hasUnread ? "bg-blue-50" : ""}`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <h3 className="font-medium text-lg">{conversation.partnerName}</h3>
            {hasUnread && <FaCircle className="ml-2 text-blue-500" size={12} />}
          </div>

          <div className="flex space-x-2">
            <button
              onClick={toggleThread}
              className="text-xs text-blue-600 px-2 py-1 border border-blue-200 rounded hover:bg-blue-50"
            >
              {isExpanded ? "Hide" : "Show"} conversation
            </button>
          </div>
        </div>

        {/* Latest message preview */}
        {latestMessage.isSentByMe || isExpanded || latestMessage.isRead ? (
          <MessagePreview message={latestMessage} onDelete={onDelete} />
        ) : (
          <div className="text-gray-500 text-sm italic">
            New message received — click "Show conversation" to view
          </div>
        )}
      </div>

      {/* Full conversation */}
      {isExpanded && (
        <div className="border-t">
          <div className="bg-gray-100 p-2">
            <div className="text-xs text-gray-500 px-2 py-1">
              Conversation History
            </div>
            {conversation.messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-3 border-t border-gray-100 ${
                  msg.isSentByMe ? "bg-blue-50" : ""
                }`}
              >
                <MessagePreview
                  message={msg}
                  isDetailed={true}
                  onDelete={onDelete}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reply form */}
      <div className="p-3 border-t">
        <MessageReply
          messageId={latestMessage.id}
          onReply={onReply}
          recipientName={conversation.partnerName}
        />
      </div>
    </div>
  );
};

const UserAvatar = ({ user, size = "md" }) => {
  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  return (
    <div
      className={`rounded-full bg-gray-300 flex items-center justify-center ${sizeClasses[size]}`}
      title={user.name}
    >
      {user.name?.charAt(0).toUpperCase() || "U"}
    </div>
  );
};

// Helper component for message preview
const MessagePreview = ({ message, isDetailed = false, onDelete }) => {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0">
        {message.isSentByMe ? (
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-600 text-xs font-medium">You</span>
          </div>
        ) : (
          <UserAvatar user={message.sender} size="sm" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div className="font-medium text-sm">
            {message.isSentByMe ? "You" : message.sender.name}
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-xs text-gray-500">
              {new Date(message.timestamp).toLocaleString("en-US", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </div>

            {isDetailed && (
              <button
                onClick={() => onDelete(message.id)}
                className="text-xs text-gray-400 hover:text-red-500"
                title="Delete message"
              >
                Delete
              </button>
            )}
          </div>
        </div>

        <div className="mt-1 text-gray-700 text-sm">{message.message}</div>

        {!message.isRead && !message.isSentByMe && (
          <div className="mt-1">
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">
              Unread
            </span>
          </div>
        )}

        {message.responseTo && (
          <div className="text-xs text-gray-400 mt-1">
            Reply to previous message
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageList;
