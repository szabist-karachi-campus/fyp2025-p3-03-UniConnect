
import { toast } from "react-toastify";

const useInstFormValidation = () => {
  const validateForm = ({ info, profilePicture, programs, scholarships }) => {
    if (
      !info.address ||
      !info.phoneNumber ||
      !info.city ||
      !info.link ||
      !info.applicationDeadline ||
      programs.length === 0 ||
      scholarships.length === 0
    ) {
      toast.error(
        "Please fill all the fields and select at least one program and one scholarship."
      );
      return false;
    }
    if (!profilePicture || !info.profilePicture) {
      toast.error("Please upload a profile picture.");
      return false;
    }
    const phoneRegex = /^(\+?[0-9\s-]*)$/;
    if (!phoneRegex.test(info.phoneNumber)) {
      toast.error("Please enter a valid phone number.");
      return false;
    }
    return true;
  };

  return { validateForm };
};

export default useInstFormValidation;
