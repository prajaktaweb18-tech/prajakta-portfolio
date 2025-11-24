import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const Contactus = ({ colors }) => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_z0t6glh",   // replace with your EmailJS service ID
        "template_uxcl0nf",  // replace with your EmailJS template ID
        form.current,
        "zOvdtouryI2fRkn_o"    // replace with your EmailJS public key
      )
      .then(
        (result) => {   
          console.log(result.text);
          alert("Message sent successfully ✅");
          e.target.reset(); // clear form 
        },
        (error) => {
          console.log(error.text);
          alert("Something went wrong ❌");
        }
      );
  };

  return (
    <section
      className={colors ? "navbar-light contacts-me" : "navbar-dark contacts-me"}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-md-12">
          <h2 class="projects-title contact-title">Get in Touch with Me</h2>
            <div className="forms-flex">
              {/* Left Side Form */}
              <div className="form-part-left">
                <div className="contact-form-container">
                  <form ref={form} onSubmit={sendEmail} className="contact-form">
                    <h2>Contact Me</h2>

                    <input
                      type="text"
                      placeholder="Your Name"
                      name="name"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      name="user_email"
                      required
                    />
                    <textarea
                      placeholder="Your Message"
                      rows="5"
                      name="message"
                      required
                    ></textarea>

                    <button type="submit">Send</button>
                  </form>
                </div>
              </div>

              {/* Right Side Contact Info */}
             {/* <div className="contact-wrapper">
  <div className="contact-card">
    <div className="contact-item">
      <div className="icon-circle">
        <i className="fa fa-envelope"></i>
      </div>
      <span>prajaktaweb18@gmail.com</span>
    </div>

    <div className="contact-item">
      <div className="icon-circle">
        <i className="fa fa-phone"></i>
      </div>
      <span>9284151840</span>
    </div>

    <div className="contact-item">
      <div className="icon-circle">
        <i className="fa fa-map-marker"></i>
      </div>
      <span>New Panvel</span>
    </div>
  </div>
</div> */}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactus;
