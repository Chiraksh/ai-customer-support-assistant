const validateChatRequest = ({ name, message }) => {
  const errors = {};

  if (!name || typeof name !== "string" || !name.trim()) {
    errors.name = "Name is required.";
  }

  if (!message || typeof message !== "string" || !message.trim()) {
    errors.message = "Message is required.";
  }

  if (message && typeof message === "string" && message.length > 1000) {
    errors.message = "Message must be 1000 characters or less.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

module.exports = validateChatRequest;