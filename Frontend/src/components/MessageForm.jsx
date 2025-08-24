// components/Shared/MessageForm.jsx
import React from "react";
import { FaPaperPlane } from "react-icons/fa";

const MessageForm = ({
  recipientEmail,
  setRecipientEmail,
  newMessage,
  setNewMessage,
  onSubmit,
  loading,
  recipientLabel = "Recipient Email",
  recipientPlaceholder = "Enter recipient's email",
}) => {
  return (
    <form onSubmit={onSubmit} className="mt-4 bg-white p-4 rounded-lg shadow">
      <div className="mb-4 flex flex-col gap-3">
        <label
          htmlFor="recipient"
          className="block text-sm font-medium text-gray-700"
        >
          {recipientLabel}
        </label>
        <input
          id="recipient"
          type="email"
          value={recipientEmail}
          onChange={(e) => setRecipientEmail(e.target.value)}
          placeholder={recipientPlaceholder}
          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primaryColor rounded"
          required
        />
      </div>
      <div className="mb-4 flex flex-col gap-3">
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700"
        >
          Message
        </label>
        <textarea
          id="message"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message here"
          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-primaryColor rounded"
          rows="4"
          required
        ></textarea>
      </div>
      <button
        type="submit"
        className="flex justify-start items-center bg-secondaryColor text-white py-2 px-4 rounded-full hover:bg-primaryColor transition duration-200"
        disabled={loading}
      >
        <FaPaperPlane className="mr-2" />
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default MessageForm;
