import React from "react";
import InboxContainer from "../../components/InboxContainer";

const StudentInbox = () => {
  return (
    <InboxContainer
      title="Student Inbox"
      fetchUrl="/messages/student/messages"
      sendUrl="/messages/student/send-message"
      replyUrlPrefix="/messages/student/message"
      deleteUrlPrefix="/messages/student/message"
      readUrlPrefix="/messages/student/message"
      recipientKey="instituteEmail"
    />
  );
};

export default StudentInbox;
