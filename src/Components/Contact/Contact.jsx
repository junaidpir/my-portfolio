import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {

  const form = useRef();

  const [finaldata, setfinaldata] = useState("");

  const submit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_5uewkua",
        "template_ltm1q4l",
        form.current,
        "MoTa-QfnC1PyN31BK"
      )
      .then(() => {
        setfinaldata("Thank you for reaching us. Your message has been sent!");
        form.current.reset();
      })
      .catch((error) => {
        console.log("FAILED...", error);
        setfinaldata("Something went wrong. Please try again.");
      });

  };

  return (
    <div>
      <h1>{finaldata}</h1>

      <form ref={form} onSubmit={submit} className="contact-container">
        <input name="first_name" type="text" placeholder="First name" required />
        <input name="last_name" type="text" placeholder="Last name" required />
        <input name="contact_number" type="text" placeholder="Contact" required />
        <input name="user_email" type="email" placeholder="Enter email" required />
        <textarea name="message" placeholder="Message" required></textarea>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
