import React, { useEffect, useRef } from "react";
import { FaCheckCircle, FaPaperPlane } from "react-icons/fa";

const SupportChatArea = ({
  selectedTicket,
  handleReplyTicket,
  replyMessage,
  setReplyMessage,
  handleCloseTicket,
  formatDate,
}) => {
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [selectedTicket?.messages]);
  return (
    <div className="w-full md:w-2/3">
      {selectedTicket ? (
        <div className="bg-white rounded-lg border-2 h-[calc(100vh-150px)] flex flex-col">
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold">{selectedTicket.issue}</h2>
            <p className="text-sm text-gray-600">
              Status:{" "}
              {selectedTicket.status.replace(/\b\w/g, (l) => l.toUpperCase())} |
              Created: {formatDate(selectedTicket.createdAt)}
            </p>
          </div>
          <div className="flex-grow overflow-y-auto p-4" ref={chatContainerRef}>
            <div className="space-y-4">
              {selectedTicket.messages.length > 0 ? (
                selectedTicket.messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      !msg.fromAdmin ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[70%] p-3 rounded-lg ${
                        !msg.fromAdmin
                          ? "bg-secondaryColor text-white"
                          : "bg-gray-200 text-gray-900"
                      }`}
                    >
                      <p>{msg.message}</p>
                      <p className="text-xs mt-1 opacity-75">
                        {formatDate(msg.date)}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500">No messages yet.</p>
              )}
            </div>
          </div>
          {selectedTicket.status === "open" ? (
            <div className="p-4 border-t">
              <form onSubmit={handleReplyTicket} className="flex items-center">
                <input
                  type="text"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your reply here..."
                  className="flex-grow p-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-sebg-secondaryColor"
                  disabled={selectedTicket.status === "closed"}
                />
                <button
                  type="submit"
                  className="bg-secondaryColor text-white px-4 py-3 rounded-r-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-sebg-secondaryColor focus:ring-offset-2"
                >
                  <FaPaperPlane />
                </button>
              </form>
              {selectedTicket.status === "open" && (
                <button
                  onClick={() => handleCloseTicket(selectedTicket.ticketId)}
                  className="mt-2 w-full bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  <FaCheckCircle className="inline mr-2" />
                  Close Ticket
                </button>
              )}
            </div>
          ) : (
            <p className="text-center text-gray-500 p-4">
              This ticket has been closed!
            </p>
          )}
        </div>
      ) : (
        <div className="flex justify-center items-center h-full text-center text-gray-500 mt-8">
          Select a ticket to view details and reply.
        </div>
      )}
    </div>
  );
};

export default SupportChatArea;
