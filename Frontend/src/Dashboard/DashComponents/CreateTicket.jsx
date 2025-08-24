import React from "react";

const CreateTicket = ({
  handleCreateTicket,
  newTicketIssue,
  setNewTicketIssue,
  setIsCreatingTicket,
}) => {
  return (
    <div className="bg-white p-4 rounded-lg border my-4">
      <h2 className="text-xl font-semibold mb-4">Create New Ticket</h2>
      <form onSubmit={handleCreateTicket}>
        <div className="mb-4">
          <label htmlFor="ticketIssue" className="block text-sm font-medium">
            Issue:
          </label>
          <input
            type="text"
            id="ticketIssue"
            value={newTicketIssue}
            onChange={(e) => setNewTicketIssue(e.target.value)}
            placeholder="Enter ticket issue"
            className="w-full p-2 border rounded-md outline-primaryColor"
          />
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setIsCreatingTicket(false)}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-secondaryColor text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTicket;
