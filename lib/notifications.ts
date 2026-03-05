import twilio from "twilio";
import sgMail from "@sendgrid/mail";

export const sendSms = async (to: string, body: string) => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;

  if (!accountSid || !authToken || !fromNumber) {
    throw new Error("Twilio environment variables are not configured.");
  }

  const client = twilio(accountSid, authToken);
  return client.messages.create({ to, from: fromNumber, body });
};

export const sendEmail = async (to: string, subject: string, text: string) => {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const from = process.env.EMAIL_FROM;

  if (!apiKey || !from) {
    throw new Error("Email provider environment variables are not configured.");
  }

  sgMail.setApiKey(apiKey);
  return sgMail.send({ to, from, subject, text });
};
