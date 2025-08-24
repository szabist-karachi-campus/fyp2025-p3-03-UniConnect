import React, { useEffect, useState, useRef } from "react";
import { FaReply, FaCheckCircle, FaPaperPlane } from "react-icons/fa";
import api from "../../utils/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminSupportTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const chatContainerRef = useRef(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [selectedTicket?.messages]);

  const fetchTickets = async () => {
    try {
      const response = await api.get("admin/support-tickets");
      console.log(response);
      setTickets(response);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  const handleSelectTicket = (ticket) => {
    setSelectedTicket(ticket);
    setReplyMessage("");
  };

  const handleReplyTicket = async (e) => {
    e.preventDefault();

    if (!selectedTicket || !replyMessage.trim()) {
      toast.error("Please enter a reply message.");
      return;
    }

    try {
      await api.post(`admin/ticket/${selectedTicket.ticketId}/reply`, {
        message: replyMessage,
      });

      setReplyMessage("");
      setSelectedTicket((prevTicket) => ({
        ...prevTicket,
        messages: [
          ...prevTicket.messages,
          { message: replyMessage, date: new Date(), fromAdmin: true },
        ],
      }));
      fetchTickets();
    } catch (error) {
      console.error("Error replying to ticket:", error);
      toast.error("Failed to send reply. Please try again later.");
    }
  };

  const handleCloseTicket = async (ticketId) => {
    try {
      const response = await api.put(`admin/support-ticket/${ticketId}/close`);
      console.log(response);

      toast.success(response.message || "Ticket closed successfully.");

      setTickets((prevTickets) =>
        prevTickets.map((ticket) =>
          ticket.ticketId === ticketId
            ? { ...ticket, status: "closed" }
            : ticket
        )
      );

      if (selectedTicket && selectedTicket.ticketId === ticketId) {
        setSelectedTicket((prevTicket) => ({
          ...prevTicket,
          status: "closed",
        }));
      }
      fetchTickets();
    } catch (error) {
      console.log(error);
      toast.error("Failed to close ticket. Please try again later.");
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleString("en-US", {
      dateStyle: "short",
      timeStyle: "short",
    });

  return (
    <div className="container mx-auto p-4">
      <ToastContainer position="top-center" autoClose={3000} />

      <h1 className="text-2xl font-bold mb-4">Support Ticket Management</h1>
      {tickets.length > 0 ? (
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/3">
            <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto ">
              {tickets.map((ticket) => (
                <div
                  key={ticket.ticketId}
                  className={`px-2 py-4 border rounded cursor-pointer min-h-24 flex flex-col justify-between ${
                    selectedTicket?.ticketId === ticket.ticketId
                      ? "border-l-4 border-l-primaryColor bg-gray-100"
                      : ""
                  }`}
                  onClick={() => handleSelectTicket(ticket)}
                >
                  <div className="font-semibold">{ticket.issue}</div>
                  <div className="text-sm text-gray-600">
                    {ticket.userType === "student"
                      ? "Student Id"
                      : "Institute Id"}
                    : {ticket.userId}
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        ticket.status === "open"
                          ? "bg-blue-200 text-blue-800"
                          : "bg-gray-200 text-gray-800"
                      }`}
                    >
                      {ticket.status.replace(/\b\w/g, (l) => l.toUpperCase())}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatDate(ticket.createdAt)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:w-2/3">
            {selectedTicket ? (
              <div className="bg-white rounded-lg border-2 h-[calc(100vh-150px)] flex flex-col">
                <div className="p-4 border-b">
                  <h2 className="text-xl font-semibold">
                    {selectedTicket.issue}
                  </h2>
                  <p className="text-sm text-gray-600">
                    From:{" "}
                    {selectedTicket.userType === "student"
                      ? "Student"
                      : "Institute"}{" "}
                    (ID: {selectedTicket.userId})
                  </p>
                  <p className="text-sm text-gray-600">
                    Status:{" "}
                    {selectedTicket.status.replace(/\b\w/g, (l) =>
                      l.toUpperCase()
                    )}{" "}
                    | Created: {formatDate(selectedTicket.createdAt)}
                  </p>
                </div>
                <div
                  className="flex-grow overflow-y-auto p-4"
                  ref={chatContainerRef}
                >
                  <div className="space-y-4">
                    {selectedTicket.messages.length > 0 ? (
                      selectedTicket.messages.map((msg, index) => (
                        <div
                          key={index}
                          className={`flex ${
                            msg.fromAdmin ? "justify-end" : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[70%] p-3 rounded-lg ${
                              msg.fromAdmin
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
                      <p className="text-center text-gray-500">
                        No messages yet.
                      </p>
                    )}
                  </div>
                </div>
                {selectedTicket.status === "open" ? (
                  <div className="p-4 border-t">
                    <form
                      onSubmit={handleReplyTicket}
                      className="flex items-center"
                    >
                      <input
                        type="text"
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        placeholder="Type your reply here..."
                        className="flex-grow p-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-sebg-secondaryColor"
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
                        onClick={() =>
                          handleCloseTicket(selectedTicket.ticketId)
                        }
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
        </div>
      ) : (
        <h4 className="flex justify-center items-center max-h-full min-h-52 text-2xl font-bold">
          There are no tickets yet!
        </h4>
      )}
    </div>
  );
};

export default AdminSupportTickets;
