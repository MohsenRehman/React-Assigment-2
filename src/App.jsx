import "./Style.css";

function App() {
  // Developer profiles data
  const developers = [
    {
      name: "Mohsen Rehman",
      profession: "Frontend Developer",
      experience: 2,
      bio: "I am learning the web Development and looking forward for the Software Enginerring",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      image: ".//medical website.jpg",
    },

    {
      name: "Ali Khan",
      profession: "UI Developer",
      experience: 3,
      bio: "Like to make the use friendly interface and build the modern website using the modern apps and mehtods.",
      skills: ["HTML", "CSS", "Tailwind", "React"],
      image: ".//HTML.jpg",
    },

    {
      name: "Sara Ahmed",
      profession: "Full Stack Developer",
      experience: 4,
      bio: "I love working with the new technology and coding with modern techniques and AI.",
      skills: ["JavaScript", "React", "Node.js", "MongoDB"],
      image: ".//javascript.jpg",
    },
  ];

  return (
    <>
      <h1 style={{ textAlign: "center", color: "darkblue" }}>
        Developer Profiles
      </h1>

      <div className="profile-container">
        {developers.map((dev, index) => (
          <div className="profile-card" key={index} style={{ padding: "20px" }}>
            <img src={dev.image} alt="profile" className="profile-image" />

            <h2 className="profile-name">{dev.name}</h2>

            <p>
              <strong>Profession:</strong> {dev.profession}
            </p>

            <p>
              <strong>Experience:</strong> {dev.experience} years
            </p>

            <p>{dev.bio}</p>

            <h3>Skills</h3>
            <ul className="skills-list">
              {dev.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            <button className="contact-button" style={{ marginTop: "10px" }}>
              Contact
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
