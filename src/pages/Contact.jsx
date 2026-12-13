import { useState } from "react";
import { useTranslation } from "react-i18next";
import { sendMessage } from "../api.js";

function Contact() {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    sendMessage({ name: name, email: email, message: message }).then(() => {
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    });
  }

  return (
    <div className="bg-white rounded shadow p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-[#1f2a5c] mb-4">{t("contact")}</h1>

      {sent && <p className="text-green-700 mb-4">{t("messageSent")}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label>{t("name")}</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />

        <label>{t("email")}</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
        />

        <label>{t("message")}</label>
        <textarea
          rows="4"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 rounded"
        ></textarea>

        <button type="submit" className="bg-[#1f2a5c] text-white py-2 rounded">
          {t("send")}
        </button>
      </form>
    </div>
  );
}

export default Contact;
