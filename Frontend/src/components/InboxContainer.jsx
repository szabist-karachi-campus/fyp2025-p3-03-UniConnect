import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MessageList from "../Dashboard/DashComponents/MessageList";
import MessageForm from "../components/MessageForm";
import api from "../utils/api";
const InboxContainer = ({
  title,
  fetchUrl,
  sendUrl,
  replyUrlPrefix,
  deleteUrlPrefix,
  readUrlPrefix,
  recipientKey,
}) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshCount, setRefreshCount] = useState(1);

  useEffect(() => {
    const fetchInbox = async () => {
      try {
        setLoading(true);
        const response = await api.get(fetchUrl);
        if (response.success) {
          setMessages(response.data);
        } else {
          toast.error("Failed to load messages");
        }
      } catch (error) {
        console.error("Error fetching inbox:", error);
        toast.error("Failed to load messages. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchInbox();
  }, [refreshCount]);

  const handleMarkRead = async (messageId) => {
    try {
      const response = await api.put(`${readUrlPrefix}/${messageId}/read`);
      if (response.success) {
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === messageId ? { ...msg, isRead: true } : msg
          )
        );
        setRefreshCount((prev) => prev + 1);
      } else {
        toast.error("Failed to mark message as read");
      }
    } catch (error) {
      console.error("Error marking message as read:", error);
      toast.error("Error marking message as read");
    }
  };

  const handleDeleteMessage = async (messageId) => {
    try {
      const response = await api.delete(`${deleteUrlPrefix}/${messageId}`);
      if (response.success) {
        toast.success("Message deleted");
        setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
        setRefreshCount((prev) => prev + 1);
      } else {
        toast.error("Failed to delete message");
      }
    } catch (error) {
      console.error("Error deleting message:", error);
      toast.error("Error deleting message");
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim() || !recipientEmail.trim()) {
      toast.error("Please enter both recipient email and message.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        [recipientKey]: recipientEmail,
        message: newMessage,
      };
      console.log("Recipient Email:", recipientEmail);

      const response = await api.post(sendUrl, payload);
      console.log("Response:", response);

      // const data = response.data;
      if (response.success) {
        toast.success(response.message || "Message sent successfully");
        setNewMessage("");
        setRecipientEmail("");
        setRefreshCount((prev) => prev + 1);
      } else {
        toast.error(response.message || "Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReplyToMessage = async (messageId, replyText) => {
    if (!replyText.trim()) {
      toast.error("Please enter a reply message.");
      return;
    }

    try {
      const response = await api.post(`${replyUrlPrefix}/${messageId}/reply`, {
        message: replyText,
      });

      if (response.success) {
        toast.success(response.message || "Reply sent successfully");
        setRefreshCount((prev) => prev + 1);
      } else {
        toast.error(response.message || "Failed to send reply");
      }
    } catch (error) {
      console.error("Error replying to message:", error);
      toast.error("Failed to send reply. Please try again later.");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <ToastContainer position="top-center" autoClose={3000} />
      <h1 className="text-2xl font-bold mb-4">{title}</h1>

      {loading && messages.length === 0 ? (
        <div className="text-center py-4">Loading messages...</div>
      ) : messages.length > 0 ? (
        <MessageList
          messages={messages}
          onReply={handleReplyToMessage}
          onMarkRead={handleMarkRead}
          onDelete={handleDeleteMessage}
        />
      ) : (
        <div className="text-center py-8 text-gray-500">No messages yet</div>
      )}

      <MessageForm
        recipientEmail={recipientEmail}
        setRecipientEmail={setRecipientEmail}
        newMessage={newMessage}
        setNewMessage={setNewMessage}
        loading={loading}
        onSubmit={handleSendMessage}
      />
    </div>
  );
};

export default InboxContainer;
