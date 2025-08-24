// MessageReply.jsx
import React, { useState } from "react";
import { FaPaperPlane, FaReply } from "react-icons/fa";

const MessageReply = ({ messageId, onReply }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmitReply = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim()) return;

    setLoading(true);
    try {
      await onReply(messageId, replyMessage);
      setReplyMessage("");
      setShowReplyForm(false);
    } catch (error) {
      console.error("Error in reply component:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-2">
      {!showReplyForm ? (
        <button
          onClick={() => setShowReplyForm(true)}
          className="flex items-center text-sm text-blue-600 hover:text-blue-800"
        >
          <FaReply className="mr-1" /> Reply
        </button>
      ) : (
        <form onSubmit={handleSubmitReply} className="mt-2">
          <textarea
            value={replyMessage}
            onChange={(e) => setReplyMessage(e.target.value)}
            placeholder="Type your reply here"
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primaryColor"
            rows="3"
            required
          ></textarea>
          <div className="flex justify-end mt-2 space-x-2">
            <button
              type="button"
              onClick={() => setShowReplyForm(false)}
              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center px-3 py-1 text-sm bg-secondaryColor text-white rounded hover:bg-primaryColor"
              disabled={loading}
            >
              <FaPaperPlane className="mr-1" />
              {loading ? "Sending..." : "Send Reply"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default MessageReply;
