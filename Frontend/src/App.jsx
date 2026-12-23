
import React, { useState, useMemo, useEffect } from "react";
import "./App.css";

import {
  getCareers,
  getCareerRecommendations,
  sendChatMessage,
} from "./api";

const skillOptions = [
  "Java",
  "Python",
  "HTML",
  "CSS",
  "JavaScript",
  "SQL",
  "Machine Learning",
  "Mathematics",
  "Problem Solving",
  "Excel",
  "Figma",
  "Creativity",
];

const interests = [
  "Technology",
  "Artificial Intelligence",
  "Data Science",
  "Design",
];

const suggestions = [
  "Which career is suitable for me?",
  "How can I become an AI engineer?",
  "What skills should I learn?",
  "Give me a frontend developer roadmap.",
];

function App() {
  const [activeTab, setActiveTab] = useState("Home");

  // Career data from backend
  const [careers, setCareers] = useState([]);
  const [careersLoading, setCareersLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // Career search
  const [search, setSearch] = useState("");

  // Career matcher
  const [education, setEducation] = useState("B.Tech");
  const [interest, setInterest] = useState("Technology");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [matcherMessage, setMatcherMessage] = useState("");
  const [matcherLoading, setMatcherLoading] = useState(false);

  // Chatbot
  const [message, setMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    {
      sender: "bot",
      text: "Hello! I'm CareerCompass, your career guidance assistant. Tell me about your interests, skills or career goals. Let's explore your options together!",
    },
  ]);

  // Load career information from Spring Boot backend
  useEffect(() => {
    async function loadCareers() {
      try {
        setCareersLoading(true);
        setApiError("");

        const data = await getCareers();

        if (!Array.isArray(data)) {
          throw new Error("Invalid career data received from backend.");
        }

        const normalizedCareers = data.map((career) => ({
          ...career,
          id: career.id ?? career.careerKey,
          skills: career.skills ?? [],
          roadmap: career.roadmap ?? [],
        }));

        setCareers(normalizedCareers);
      } catch (error) {
        console.error("Career loading error:", error);
        setApiError(
          "Unable to load careers. Please make sure the backend is running."
        );
      } finally {
        setCareersLoading(false);
      }
    }

    loadCareers();
  }, []);

  // Search careers loaded from backend
  const filteredCareers = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return careers;

    return careers.filter((career) =>
      [
        career.title,
        career.category,
        career.description,
        ...(career.skills || []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [search, careers]);

  // Navigation
  function navigateTo(tab) {
    setActiveTab(tab);

    const ids = {
      Home: "home",
      Careers: "careers",
      About: "about",
      Chatbot: "chatbot",
      "Career Matcher": "career-match",
    };

    document
      .getElementById(ids[tab] || "home")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  // Select or deselect skills
  function toggleSkill(skill) {
    setSelectedSkills((current) =>
      current.includes(skill)
        ? current.filter((item) => item !== skill)
        : [...current, skill]
    );

    setMatcherMessage("");
  }

  // Get career recommendations from backend
async function findCareerMatches(event) {
  event.preventDefault();

  // Validate form inputs
  if (!education || !interest || selectedSkills.length === 0) {
    setMatcherMessage(
      "Please select your education, interest and at least one skill."
    );
    setRecommendations([]);
    return;
  }

  try {
    setMatcherLoading(true);
    setMatcherMessage("");
    setRecommendations([]);

    const results = await getCareerRecommendations(
      education,
      interest,
      selectedSkills
    );

    if (!Array.isArray(results)) {
      throw new Error("Invalid recommendation response from backend.");
    }

    const normalizedResults = results.map((career) => ({
      ...career,
      id: career.id ?? career.careerKey,
      skills: career.skills ?? [],
      roadmap: career.roadmap ?? [],
      matchingSkills: career.matchingSkills ?? [],
    }));

    setRecommendations(normalizedResults);

    setMatcherMessage(
      normalizedResults.length > 0
        ? `Recommendations generated for ${education} with an interest in ${interest}.`
        : "No close matches found. Try selecting more skills or another interest."
    );
  } catch (error) {
    console.error("Career matcher error:", error);

    setMatcherMessage(
      "Unable to generate recommendations. Please check your backend and try again."
    );

    setRecommendations([]);
  } finally {
    setMatcherLoading(false);
  }
}

  // Send message to Spring Boot chatbot backend
  async function sendMessage(customMessage) {
    const userMessage = (customMessage ?? message).trim();

    if (!userMessage || chatLoading) return;

    setMessage("");

    setChatHistory((history) => [
      ...history,
      { sender: "user", text: userMessage },
    ]);

    try {
      setChatLoading(true);

      const data = await sendChatMessage(userMessage);

      // Support common chatbot response formats
      const botResponse =
        typeof data === "string"
          ? data
          : data.reply ??
            data.response ??
            data.message ??
            data.answer ??
            "I received your message, but no response text was returned.";

      setChatHistory((history) => [
        ...history,
        { sender: "bot", text: String(botResponse) },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);

      setChatHistory((history) => [
        ...history,
        {
          sender: "bot",
          text: "Sorry, I couldn't connect to the chatbot backend. Please check whether the backend is running and try again.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <a
          className="brand"
          href="#home"
          onClick={() => setActiveTab("Home")}
        >
          <span className="brand-icon">✦</span>
          <span>CareerCompass</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {["Home", "Careers", "Career Matcher", "About", "Chatbot"].map(
            (tab) => (
              <button
                key={tab}
                className={
                  activeTab === tab ? "nav-link active" : "nav-link"
                }
                onClick={() => navigateTo(tab)}
              >
                {tab}
              </button>
            )
          )}
        </nav>

        <button
          className="nav-button"
          onClick={() => navigateTo("Career Matcher")}
        >
          Get Guidance <span>→</span>
        </button>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span>✦</span> YOUR FUTURE STARTS HERE
            </div>

            <h1>
              Discover Your Path.
              <br />
              <span>Build Your Future.</span>
            </h1>

            <p className="hero-description">
              Confused about your career? CareerCompass helps students and
              freshers explore career opportunities based on their skills,
              interests and goals.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => navigateTo("Career Matcher")}
              >
                Find My Career <span>→</span>
              </button>

              <button
                className="secondary-button"
                onClick={() => navigateTo("Careers")}
              >
                Explore Careers
              </button>
            </div>

            <div className="hero-note">
              <span>✓</span> Find direction. Learn skills. Grow confidently.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />

            <div className="compass-card">
              <div className="compass-top">
                <span>✦ CareerCompass</span>
                <span className="online-dot">● Online</span>
              </div>

              <div className="compass-symbol">🧭</div>

              <h3>Your journey, your direction.</h3>

              <p>Discover opportunities that match your potential.</p>

              <div className="visual-tags">
                <span>Skills</span>
                <span>Interests</span>
                <span>Goals</span>
              </div>
            </div>

            <div className="floating-card floating-one">
              <span>🚀</span>
              <div>
                <strong>Explore</strong>
                <small>New opportunities</small>
              </div>
            </div>

            <div className="floating-card floating-two">
              <span>🎯</span>
              <div>
                <strong>Find your path</strong>
                <small>Build your future</small>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="benefits">
          <div>
            <span className="benefit-icon">🎓</span>
            <div>
              <strong>For Students</strong>
              <small>Explore career possibilities</small>
            </div>
          </div>

          <div>
            <span className="benefit-icon">💡</span>
            <div>
              <strong>Skill Discovery</strong>
              <small>Understand your strengths</small>
            </div>
          </div>

          <div>
            <span className="benefit-icon">🧭</span>
            <div>
              <strong>Career Direction</strong>
              <small>Plan your next steps</small>
            </div>
          </div>
        </section>

        {/* CAREER MATCHER SECTION */}
        <section className="matcher-section section" id="career-match">
          <div className="section-heading">
            <div className="eyebrow">PERSONALIZED CAREER DISCOVERY</div>

            <h2>Find Career Paths That Match You</h2>

            <p>
              Share your education, interests and skills to see example career
              matches.
            </p>
          </div>

          <form className="matcher-form" onSubmit={findCareerMatches}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="education">Your education</label>

                <select
                  id="education"
                  value={education}
                  onChange={(event) => setEducation(event.target.value)}
                >
                  {[
                    "B.Tech",
                    "B.E.",
                    "B.Sc.",
                    "BCA",
                    "MCA",
                    "M.Tech",
                    "Other",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="interest">Main interest</label>

                <select
                  id="interest"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                >
                  {interests.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Select your current skills</label>

              <p className="form-hint">
                Choose all that apply. You can select more than one.
              </p>

              <div className="skill-selection">
                {skillOptions.map((skill) => (
                  <label
                    className={`skill-option ${
                      selectedSkills.includes(skill) ? "selected" : ""
                    }`}
                    key={skill}
                  >
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                    />

                    {skill}
                  </label>
                ))}
              </div>
            </div>

            <button
              className="primary-button matcher-submit"
              type="submit"
              disabled={matcherLoading}
            >
              {matcherLoading
                ? "Generating Recommendations..."
                : "Find My Career Matches →"}
            </button>

            {matcherMessage && (
              <p className="matcher-message" role="status">
                {matcherMessage}
              </p>
            )}
          </form>

          {recommendations.length > 0 && (
            <div className="recommendation-results">
              <h3>Your example career matches</h3>

              <p>
                These scores compare your selected skills and interest with
                the career profiles stored in the database.
              </p>

              {recommendations.map((career, index) => (
                <article
                  className="recommendation-card"
                  key={career.id ?? `${career.title}-${index}`}
                >
                  <div className="recommendation-top">
                    <div className="recommendation-icon">
                      {career.icon}
                    </div>

                    <div className="recommendation-title">
                      <h4>{career.title}</h4>
                      <span>{career.category}</span>
                    </div>

                    <div className="match-score">
                      {career.score ?? 0}%
                      <small>Match score</small>
                    </div>
                  </div>

                  <p>{career.description}</p>

                  <div className="matched-skills">
                    <strong>Matching skills:</strong>{" "}
                    {career.matchingSkills.join(", ") ||
                      "No direct skill match"}
                  </div>

                  <div className="roadmap">
                    <strong>Suggested next steps</strong>

                    <ol>
                      {career.roadmap.map((step, stepIndex) => (
                        <li key={`${career.id}-${stepIndex}`}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </article>
              ))}

              <p className="result-disclaimer">
                Demonstration only: these scores are based on a simple
                rule-based comparison, not a validated career assessment or
                guarantee of suitability.
              </p>
            </div>
          )}
        </section>

        {/* CAREERS SECTION */}
        <section className="career-section section" id="careers">
          <div className="section-heading">
            <div className="eyebrow">EXPLORE YOUR POSSIBILITIES</div>

            <h2>Discover Career Paths</h2>

            <p>
              Explore different career options and the skills commonly used
              in each field.
            </p>
          </div>

          <div className="search-box">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search careers, categories or skills..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="career-grid">
            {careersLoading ? (
              <p className="empty-message">
                Loading careers from database...
              </p>
            ) : apiError ? (
              <p className="empty-message" role="alert">
                {apiError}
              </p>
            ) : filteredCareers.length > 0 ? (
              filteredCareers.map((career, index) => (
                <article
                  className="career-card"
                  key={career.id ?? `${career.title}-${index}`}
                >
                  <div className="career-icon">{career.icon}</div>

                  <span className="career-category">
                    {career.category}
                  </span>

                  <h3>{career.title}</h3>

                  <p>{career.description}</p>

                  <div className="skill-tags">
                    {career.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <button
                    className="text-button"
                    onClick={() => {
                      setMessage(
                        `Give me a learning roadmap for ${career.title}`
                      );
                      navigateTo("Chatbot");
                    }}
                  >
                    Ask about this career →
                  </button>
                </article>
              ))
            ) : (
              <p className="empty-message">
                No careers found. Try another search.
              </p>
            )}
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section section" id="about">
          <div className="about-content">
            <div className="eyebrow">ABOUT CAREERCOMPASS</div>

            <h2>Making Career Decisions Easier</h2>

            <p>
              CareerCompass is a career guidance website concept designed to
              help students and freshers explore career paths and make more
              informed decisions.
            </p>

            <p>
              It brings career exploration, skill discovery and learning
              roadmaps together in one place.
            </p>

            <button
              className="primary-button"
              onClick={() => navigateTo("Career Matcher")}
            >
              Try Career Matcher →
            </button>
          </div>

          <div className="about-visual">
            <div className="about-circle">🧭</div>

            <div className="about-label label-one">Discover skills</div>
            <div className="about-label label-two">Explore careers</div>
            <div className="about-label label-three">Plan your future</div>
          </div>
        </section>

        {/* CHATBOT SECTION */}
        <section className="chat-section section" id="chatbot">
          <div className="section-heading">
            <div className="eyebrow">YOUR CAREER ASSISTANT</div>

            <h2>Let's Talk About Your Future</h2>

            <p>
              Ask a question about career paths, skills or learning roadmaps.
            </p>
          </div>

          <div className="chat-window">
            <div className="chat-header">
              <div className="bot-avatar">✦</div>

              <div>
                <strong>CareerCompass Assistant</strong>

                <small>
                  <span className="status-dot" />
                  {chatLoading
                    ? "Assistant is typing..."
                    : "Connected to backend"}
                </small>
              </div>
            </div>

            <div className="chat-messages" aria-live="polite">
              {chatHistory.map((chat, index) => (
                <div
                  className={`message-row ${chat.sender}`}
                  key={`${index}-${chat.sender}`}
                >
                  {chat.sender === "bot" && (
                    <div className="message-avatar">✦</div>
                  )}

                  <div className="message-bubble">{chat.text}</div>
                </div>
              ))}
            </div>

            <div className="suggestions">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  disabled={chatLoading}
                  onClick={() => sendMessage(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              className="chat-input-area"
              onSubmit={(event) => {
                event.preventDefault();
                if (!message.trim()) {
  return;
}
                sendMessage();
              }}
            >
              <input
                type="text"
                placeholder="Ask me about your career..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                disabled={chatLoading}
              />

              <button
                type="submit"
                aria-label="Send message"
                disabled={chatLoading || !message.trim()}
              >
                ↑
              </button>
            </form>

            <p className="chat-disclaimer">
              Career guidance responses are provided by the connected backend
              chatbot. Its current implementation uses rule-based responses,
              not a live AI model.
            </p>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="cta-section">
          <div className="eyebrow">YOUR NEXT CHAPTER STARTS NOW</div>

          <h2>Your Future Is Full of Possibilities.</h2>

          <p>
            Take the first step towards discovering your career direction.
          </p>

          <button
            className="cta-button"
            onClick={() => navigateTo("Career Matcher")}
          >
            Get Started Today →
          </button>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">✦</span>
          CareerCompass
        </a>

        <p>
          Helping students explore their direction and build their future.
        </p>

        <span>
          © {new Date().getFullYear()} CareerCompass. All rights reserved.
        </span>
      </footer>
    </div>
  );
}

export default App;
