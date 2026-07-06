import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [gender, setGender] = useState("");
  const [skills, setSkills] = useState([]);
  const [about, setAbout] = useState("");

  function handleCheckbox(e) {
    const { value, checked } = e.target;

    if (checked) {
      setSkills([...skills, value]);
    } else {
      setSkills(skills.filter((skill) => skill !== value));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      name === "" ||
      email === "" ||
      password === "" ||
      gender === "" ||
      about === ""
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    console.log("===== STUDENT DETAILS =====");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Country:", country);
    console.log("Gender:", gender);
    console.log("Skills:", skills.join(", "));
    console.log("About:", about);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setPassword("");
    setCountry("Nigeria");
    setGender("");
    setSkills([]);
    setAbout("");
  }

  return (
    <div className="container">
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <label htmlFor="name">Name</label>
        <br />
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br />
        <br />

        {/* Email */}
        <label htmlFor="email">Email</label>
        <br />
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br />
        <br />

        {/* Password */}
        <label htmlFor="password">Password</label>
        <br />
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br />
        <br />

        {/* Country */}
        <label htmlFor="country">Country</label>
        <br />
        <select
          id="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="Nigeria">Nigeria</option>
          <option value="Ghana">Ghana</option>
          <option value="Kenya">Kenya</option>
          <option value="Togo">Togo</option>
        </select>

        <br />
        <br />

        {/* Gender */}
        <label>Gender</label>
        <br />

        <input
          type="radio"
          id="male"
          name="gender"
          value="Male"
          checked={gender === "Male"}
          onChange={(e) => setGender(e.target.value)}
        />
        <label htmlFor="male">Male</label>

        {"  "}

        <input
          type="radio"
          id="female"
          name="gender"
          value="Female"
          checked={gender === "Female"}
          onChange={(e) => setGender(e.target.value)}
        />
        <label htmlFor="female">Female</label>

        <br />
        <br />

        {/* Skills */}
        <label>Skills</label>
        <br />

        <input
          type="checkbox"
          id="html"
          value="HTML"
          checked={skills.includes("HTML")}
          onChange={handleCheckbox}
        />
        <label htmlFor="html">HTML</label>

        {"  "}

        <input
          type="checkbox"
          id="css"
          value="CSS"
          checked={skills.includes("CSS")}
          onChange={handleCheckbox}
        />
        <label htmlFor="css">CSS</label>

        {"  "}

        <input
          type="checkbox"
          id="javascript"
          value="JavaScript"
          checked={skills.includes("JavaScript")}
          onChange={handleCheckbox}
        />
        <label htmlFor="javascript">JavaScript</label>

        <br />
        <br />

        {/* About */}
        <label htmlFor="about">About Yourself</label>
        <br />
        <textarea
          id="about"
          rows="4"
          placeholder="Tell us about yourself"
          value={about}
          onChange={(e) => setAbout(e.target.value)}
        ></textarea>

        <br />
        <br />

        <button type="submit">Submit</button>

        {" "}

        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </form>
    </div>
  );
}

export default App;
