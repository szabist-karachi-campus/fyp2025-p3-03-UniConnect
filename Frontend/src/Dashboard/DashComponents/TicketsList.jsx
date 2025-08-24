import React from "react";

const TicketsList = ({
  tickets,
  handleSelectTicket,
  selectedTicket,
  formatDate,
}) => {
  return (
    <div className="w-full md:w-1/3">
      <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
        {tickets.map((ticket) => (
          <div
            key={ticket.ticketId}
            className={`p-2 border rounded cursor-pointer min-h-24 flex flex-col justify-between ${
              selectedTicket?.ticketId === ticket.ticketId
                ? "border-l-4 border-l-primaryColor bg-gray-100"
                : ""
            }`}
            onClick={() => handleSelectTicket(ticket)}
          >
            <div className="font-semibold">{ticket.issue}</div>
            <div className="flex justify-between items-center">
              <span
                className={`text-sm font-semibold px-2 py-1 rounded ${
                  ticket.status === "open"
                    ? "bg-blue-200 text-blue-800"
                    : "bg-red-200 text-red-800"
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
  );
};

export default TicketsList;
