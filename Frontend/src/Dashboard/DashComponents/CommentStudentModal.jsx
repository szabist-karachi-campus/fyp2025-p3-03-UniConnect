import React, { useEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";

const CommentStudentModal = ({
  comment,
  setComment,
  handleStatusChange,
  selectedStudent,
  closeModal,
}) => {
  const modalRef = useRef(null);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleClickOutside(event) {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      closeModal();
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        className="bg-white p-6 rounded-lg shadow-lg w-96 relative"
        ref={modalRef}
      >
        <button
          onClick={closeModal}
          className="absolute top-6 right-6 text-gray-500 hover:text-gray-700"
        >
          <FaXmark className="text-3xl" />
        </button>

        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Add Your Comment
        </h2>

        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows="4"
          className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondaryColor"
          placeholder="Enter your comments here..."
        />

        <div className="mt-4 flex justify-end">
          <button
            className="py-2 px-6 bg-secondaryColor text-white rounded-lg hover:bg-primaryColor"
            onClick={() =>
              handleStatusChange(
                selectedStudent.id,
                selectedStudent.status,
                "Comment submitted successfully!"
              )
            }
          >
            {comment?.trim() ? "Update" : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentStudentModal;
