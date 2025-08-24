import React, { useEffect, useState, useRef } from "react";
import { FaPlus } from "react-icons/fa";
import api from "../../utils/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateTicket from "../DashComponents/CreateTicket";
import TicketsList from "../DashComponents/TicketsList";
import SupportChatArea from "../DashComponents/SupportChatArea";

const InstituteSupportTicket = () => {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [newTicketIssue, setNewTicketIssue] = useState("");
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);
  const [refreshCount, setRefreshCount] = useState(1);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const response = await api.get("/institute/support-tickets");
      setTickets(response.tickets);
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
      await api.post(`/institute/support-ticket/${selectedTicket.ticketId}/reply`, {
        message: replyMessage,
      });
      setReplyMessage("");
      setSelectedTicket((prevTicket) => ({
        ...prevTicket,
        messages: [
          ...prevTicket.messages,
          { message: replyMessage, date: new Date(), fromAdmin: false },
        ],
      }));
      fetchTickets();
      setRefreshCount((prevCount) => prevCount + 1);
    } catch (error) {
      console.error("Error replying to ticket:", error);
      toast.error("Failed to send reply. Please try again later.");
    }
  };

  const handleCloseTicket = async (ticketId) => {
    try {
      const response = await api.put(
        `/institute/support-ticket/${ticketId}/close`
      );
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

  const handleCreateTicket = async (e) => {
    e.preventDefault();

    if (!newTicketIssue.trim()) {
      toast.error("Please type issue.");
      return;
    }

    try {
      const response = await api.post("/institute/support-ticket", {
        issue: newTicketIssue,
      });
      console.log(response);

      toast.success(response.message || "Ticket created successfully.");
      setNewTicketIssue("");
      setIsCreatingTicket(false);
      fetchTickets();
      setRefreshCount((prevCount) => prevCount + 1);
    } catch (error) {
      console.error("Error creating ticket:", error);
      toast.error("Failed to create ticket. Please try again later.");
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleString("en-US", {
      dateStyle: "short",
      timeStyle: "short",
    });

  return (
    <div className="container mx-auto p-4 overflow-hidden h-full">
      <ToastContainer position="top-center" autoClose={3000} />
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold mb-4">Support Ticket Management</h1>
        <button
          onClick={() => setIsCreatingTicket(true)}
          className="bg-secondaryColor text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none flex justify-center items-center"
        >
          <FaPlus className="mr-2" /> Create Ticket
        </button>
      </div>

      {isCreatingTicket && (
        <CreateTicket
          handleCreateTicket={handleCreateTicket}
          newTicketIssue={newTicketIssue}
          setNewTicketIssue={setNewTicketIssue}
          setIsCreatingTicket={setIsCreatingTicket}
        />
      )}

      {tickets.length > 0 ? (
        <div className="flex flex-col md:flex-row gap-4 mt-2">
          <TicketsList
            tickets={tickets}
            handleSelectTicket={handleSelectTicket}
            selectedTicket={selectedTicket}
            formatDate={formatDate}
          />
          <SupportChatArea
            selectedTicket={selectedTicket}
            handleReplyTicket={handleReplyTicket}
            replyMessage={replyMessage}
            setReplyMessage={setReplyMessage}
            handleCloseTicket={handleCloseTicket}
            formatDate={formatDate}
          />
        </div>
      ) : (
        <h4 className="flex justify-center items-center max-h-full min-h-52 text-2xl font-bold">There are no tickets yet!</h4>
      )}
    </div>
  );
};

export default InstituteSupportTicket;
