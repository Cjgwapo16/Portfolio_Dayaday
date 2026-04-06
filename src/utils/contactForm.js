export const emptyFormValues = {
  name: "",
  email: "",
  message: ""
};

export function validateContactForm(formValues) {
  const nextErrors = {};

  if (!formValues.name.trim()) {
    nextErrors.name = "Please enter your name.";
  }

  if (!formValues.email.trim()) {
    nextErrors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(formValues.email.trim())) {
    nextErrors.email = "Please enter a valid email address.";
  }

  if (!formValues.message.trim()) {
    nextErrors.message = "Please enter your message.";
  } else if (formValues.message.trim().length < 10) {
    nextErrors.message = "Message must be at least 10 characters.";
  }

  return nextErrors;
}
