import { Link } from "react-router-dom";

const Home = ({ colors }) => {
  return (
    <>
      <div className={colors ? "navbar-light home-section" : "navbar-dark home-section"}>

        {/* HERO SECTION */}
        <section>
          <div className="container">
            <div className="row align-items-center for-mob-desk">
              <div className="col-lg-6 col-md-6 text-start">
                <h1 className="hello-text">Hello 👋</h1>
                <h1>
                  This is <span className="fixeolor">Prajakta Sonawane</span><br />I'm a Professional
                </h1>
                <h1 className="pink-red">Software Developer</h1>

                <div className="mt-2 icons-groups">
                  <a href="https://www.linkedin.com/in/prajakta-sonawane-958a99192">
                    <i className="fa fa-linkedin-square" aria-hidden="true"></i>
                  </a>
                  <a href="mailto:prajaktaweb18@gmail.com">
                    <i className="fa fa-envelope" aria-hidden="true"></i>
                  </a>
                  <a href="tel:9284151840">
                    <i className="fa fa-phone" aria-hidden="true"></i>
                  </a>
                </div>

                <div className="group-btns-home">
                  <Link to="/Contactus">
               {/* <button
  className={`contact-me resume ${
    colors ? "navbar-light skill-white" : "skill-blue home-section"
  }`}
>
  Contact Me
</button> */}
 <a href="/Prajakta-Sonawane-SoftwareDeveloper.pdf" download>
                    <button className="resume">
                      contact-me
                    </button>
                  </a>
                  </Link>

                  {/* Replace with uploaded PDF */}
                  <a href="/prajakta-resume.pdf" download>
                    <button className="resume">
                      Get Resume
                    </button>
                  </a>
                </div>
              </div>

              <div className="col-lg-6 col-md-6 text-center">
                <img className="neon-border img-fluid"
                  src="/photoprofiles.jpg"
                  alt="Profile Images"
                   loading="lazy"  // <-- Lazy load added
                />
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-slider">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <h5 className="title-fix">Skills</h5>

             <div className="skills-wrapper">

  <div className="skill-card">
    <img src="/assets/html.png" alt="HTML" />
    <p>HTML</p>
  </div>

  <div className="skill-card">
    <img src="/assets/css.png" alt="CSS" />
    <p>CSS</p>
  </div>

  <div className="skill-card">
    <img src="/assets/js.png" alt="JavaScript" />
    <p>JavaScript</p>
  </div>

  <div className="skill-card">
    <img src="/assets/angularjs.png" alt="AngularJS" />
    <p>AngularJS</p>
  </div>

  <div className="skill-card">
    <img src="/assets/net.png" alt=".NET" />
    <p>.NET</p>
  </div>

  <div className="skill-card">
    <img src="/assets/react.png" alt="React" />
    <p>React</p>
  </div>

  <div className="skill-card">
    <img src="/assets/asp.png" alt="ASP.NET" />
    <p>ASP.NET</p>
  </div>

  <div className="skill-card">
    <img src="/assets/asp.png" alt="ASP.NET MVC" />
    <p>ASP.NET MVC</p>
  </div>

  <div className="skill-card">
    <img src="/assets/github.png" alt="Git" />
    <p>Git</p>
  </div>

</div>


              </div>
              <hr className="neon-hr" />
            </div>
          </div>
        </section>

        {/* SUMMARY */}
        <section className="profile">
          <div className="container">
            <h5 className="title-fix">SUMMARY</h5>

            <p className="profile-text">
              Software developer and team leader with 3.5 years of hands-on experience in AngularJS, .NET, C#, and Web APIs.
              Completed a 6-month internship gaining valuable practical skills. Possesses strong debugging abilities,
              problem solving, and SQL Server proficiency. Excited to leverage technical expertise in a new role.
            </p>
            <hr className="neon-hr" />
          </div>
        </section>

        {/* EXPERIENCE */}
       
    <section className={colors ? "navbar-light experience" : "navbar-dark experience"}>
  <div className="container">
    <div className="row">
      <div className="col-lg-12">

        <h5 className="title-fix">EXPERIENCE (3.5 YEARS)</h5>

        <div className="experience-wrapper">

          {/* EXPERIENCE DETAILS */}
          <div className="experience-card">
          <div className="shine-boxes">
  <h4>Software Developer – CMOTS Internet Technologies</h4>
            <p className="exp-duration">(Dec 2021 – Aug 2024) • Mumbai, Maharashtra</p>
          </div>
          

            <h6 className="exp-subtitle">Projects</h6>
            <ul className="exp-list">
              <li>AWS Capitaline Database</li>
              <li>Capitaline Database Transfer Pricer – Payment Module</li>
              <li>Venture DB</li>
              <li>Capitaline Economy</li>
            </ul>

            <h6 className="exp-subtitle">Responsibilities</h6>
            <ul className="exp-list">
              <li>Coding clean, efficient, and maintainable code.</li>
              <li>Designing software architecture and user interface.</li>
              <li>Gathering and analyzing user requirements.</li>
              <li>Preparing documentation & technical specifications.</li>
              <li>Coding, design, requirement preparation.</li>
              <li>Bug fixing & manual testing.</li>
            </ul>
          </div>

        </div>

            <div className="experience-wrapper">

          {/* EXPERIENCE DETAILS */}
          <div className="experience-card">
          <div className="shine-boxes">
  <h4>Software Developer – Idealake</h4>
            <p className="exp-duration">(Current Working form Dec 2024) • Mumbai, Maharashtra</p>
          </div>
          

            <h6 className="exp-subtitle">Projects</h6>
            <ul className="exp-list">
              <li>L&T Fianace</li>
              <li>Kotak Bank</li>
              <li>Tamarind Global</li>
              
            </ul>

            <h6 className="exp-subtitle">Responsibilities</h6>
            <ul className="exp-list">
              <li>Coding clean, efficient, and maintainable code.</li>
             
            </ul>
          </div>

        </div>

        <hr className="neon-hr" />

      </div>
    </div>
  </div>
</section>

        {/* EDUCATION */}
        <section className="education">
          <div className="container">
            <h5 className="title-fix">EDUCATION</h5>

            <ul >
              <li >
                <strong>Master of Computer Application</strong> (2019 – 2022)<br />
                RCPET’s Institute of Management Research & Development (86.79%)<br />
                Shirpur, Maharashtra
              </li>
              <br />
              <li>
                <strong>Bachelor of Science (Computer Science)</strong> (2016 – 2019)<br />
                MGSM’s Arts, Science & Commerce College (70.61%)<br />
                Chopda, Maharashtra
              </li>
            </ul>

            <hr className="neon-hr" />
          </div>
        </section>

        {/* PROJECTS */}
      <section className="personal-project">
  <div className="container">
    <h5 className="title-fix">PERSONAL PROJECTS</h5>

    <div className="project-card">
      <div className="project-header">
        <h4>Hospital Management System</h4>
        <span className="project-duration">(Mar 2021 – May 2021)</span>
      </div>

      <p className="project-description">
        Converts manual hospital processes into automated healthcare management.
      </p>

      <p className="project-tech">
        <strong>Tech Used:</strong> PHP, MySQL
      </p>
    </div>

    <hr className="neon-hr" />
  </div>
</section>


        {/* CERTIFICATES */}
   <section className="certificate">
  <div className="container">
    <h5 className="title-fix">CERTIFICATES</h5>

    <div className="cert-list">

      <div className="cert-item">
        <i className="fa fa-coffee cert-icon java"></i>
        <span>Java Programming – Udemy</span>
      </div>

      <div className="cert-item">
        <i className="fa fa-code cert-icon php"></i>
        <span>PHP Certification – Udemy</span>
      </div>

      <div className="cert-item">
        <i className="fa fa-database cert-icon mysql"></i>
        <span>MySQL Certification – Udemy</span>
      </div>

    </div>

    <hr className="neon-hr" />
  </div>
</section>


      </div>
    </>
  );
};

export default Home;
