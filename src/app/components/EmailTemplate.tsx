interface EmailTemplateProps {
  firstName: string;
  email: string;
  message: string;
}

export function EmailTemplate({
  firstName,
  email,
  message,
}: EmailTemplateProps) {
  return (
    <div>
      <h1>Message from {firstName}</h1>
      <p>Email: {email}</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{message}</p>
    </div>
  );
}
