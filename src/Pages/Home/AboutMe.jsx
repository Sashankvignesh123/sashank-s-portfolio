import React from "react";

export default function AboutMe() {
  return (
    <section 
      id="AboutMe" 
      className="portfolio--section" 
      style={{ gap: "40px" }} 
    >
      <div className="portfolio--container-box">
        <div className="portfolio--container">
          
          {/* Main Huge Heading Added Here */}
          <h1 className="skills--section--heading" style={{ marginBottom: "20px" }}>
            Contributions & Activity
          </h1>
          
          {/* Original Sub-title and Section Heading Restored */}
          <p className="sub--title">My Activity</p>
          <h2 className="sections--heading">Real-Time Project</h2>
        </div>
      </div>

      <div className="contributions--container" style={{ marginTop: "0px" }}>
        {/* LEFT SIDE: WebNeuroNet Project Text */}
        <div className="contributions--project--side">
          <h3 className="contributions--title">WebNeuroNet Explorer 360</h3>
          <p className="hero--section-description" style={{ marginBottom: "20px" }}>
            I spearheaded the development of a Flask-based application that utilizes the DenseNet121 deep learning model to diagnose dementia severity from user-uploaded brain images. 
          </p>
          <p className="hero--section-description">
            To enhance patient care, I integrated an AI-powered chatbot that tracks disease progression and provides personalized medical guidance based on the diagnostic results.
          </p>
        </div>

        {/* RIGHT SIDE: Custom Revolving Brain Animation */}
        <div className="contributions--stats--side" style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          
          <div className="neuro-animation-container" style={{ width: "300px", height: "300px", position: "relative" }}>
            
            {/* NEW: Pulsing Blue Animated Circle Fill */}
            <div 
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(0, 198, 255, 0.4) 0%, rgba(94, 59, 238, 0.15) 60%, transparent 80%)",
                animation: "brainPulse 2.5s ease-in-out infinite alternate",
                zIndex: 0
              }}
            ></div>

            {/* The pulsing brain core */}
            <img 
              src="img/image.png" 
              alt="Neural Brain" 
              className="brain-core" 
              style={{ width: "180px", height: "180px", zIndex: 1, position: "relative" }}
            />
            
            {/* The revolving chatbot orbit */}
            <div className="orbiting-bot-container" style={{ zIndex: 2 }}>
              <div className="bot-icon" style={{ fontSize: "45px", top: "-22px" }}>🤖</div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}