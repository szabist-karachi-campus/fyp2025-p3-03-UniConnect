import React, { useEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";

const AttachmentModal = ({ fileName, previewUrl, modalShow, setModalShow }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleClickOutside(event) {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      setModalShow(false);
    }
  }

  const isPdf = (fileName) => {
    return fileName.endsWith(".pdf");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-lg w-full sm:w-3/4 md:w-2/3 max-w-2xl relative h-[600px] text-gray-600 overflow-y-hidden p-16"
      >
        <button
          onClick={() => setModalShow(false)}
          className="absolute top-6 right-6 text-gray-500 hover:text-gray-700"
        >
          <FaXmark className="text-3xl" />
        </button>
        {isPdf(fileName) ? (
          <iframe
            src={
              previewUrl.startsWith("uploads")
                ? `${
                    import.meta.env.VITE_API_URL
                  }/${previewUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`
                : previewUrl + "#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
            }
            className="w-full h-full border border-gray-300"
          ></iframe>
        ) : (
          <img
            src={
              previewUrl.startsWith("uploads")
                ? `${import.meta.env.VITE_API_URL}/${previewUrl}`
                : previewUrl
            }
            alt="Attachment Preview"
            className="w-full object-contain border border-gray-300"
          />
        )}
      </div>
    </div>
  );
};

export default AttachmentModal;
