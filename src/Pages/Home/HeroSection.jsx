export default function HeroSection() {
  return (
    <section id="heroSection" className="hero--section">
      <div className="hero--section--content--box">
        <div className="hero--section--content">
          <p className="section--title">Hey, I'm Sashank Vignesh</p>
          <h1 className="hero--section--title">
            <span className="hero--section-title--color">Full Stack</span>{" "}
            <br />
            Developer
          </h1>
          <p className="hero--section-description">
            A versatile software engineer combining robust <br></br>full-stack development with machine learning. I build intelligent, scalable applications and thrive on solving complex technical challenges with precision.
          </p>
        </div>
        
        {/* Added marginTop to push the button down */}
        <a 
          href="https://drive.google.com/file/d/14T8gGjBaDnlmXC7Zak80X2fWLudJbSIA/view?usp=drivesdk" 
          target="_blank" 
          rel="noreferrer" 
          className="btn btn-primary"
          style={{ marginTop: "20px" }} 
        >
          Get In Touch
        </a>
      </div>
      <div className="hero--section--img">
        <img src="./img/hero_img.png" alt="Sashank Vignesh - Hero Section" />
      </div>
    </section>
  );
}