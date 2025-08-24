import React from "react";
import InboxContainer from "../../components/InboxContainer";

const InstituteInbox = () => {
  return (
    <InboxContainer
      title="Institute Inbox"
      fetchUrl="/messages/institute/messages"
      sendUrl="/messages/institute/send-message"
      replyUrlPrefix="/messages/institute/message"
      deleteUrlPrefix="/messages/institute/message"
      readUrlPrefix="/messages/institute/message"
      recipientKey="studentEmail"
    />
  );
};

export default InstituteInbox;
