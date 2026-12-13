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
    <div className="box">
      <h1>{t("contact")}</h1>

      {sent && <p className="green">{t("messageSent")}</p>}

      <form onSubmit={handleSubmit}>
        <p>{t("name")}</p>
        <input type="text" className="field" required value={name} onChange={(e) => setName(e.target.value)} />

        <p>{t("email")}</p>
        <input type="email" className="field" required value={email} onChange={(e) => setEmail(e.target.value)} />

        <p>{t("message")}</p>
        <textarea rows="4" className="field" required value={message} onChange={(e) => setMessage(e.target.value)}></textarea>

        <br />
        <button type="submit" className="button">
          {t("send")}
        </button>
      </form>
    </div>
  );
}

export default Contact;
