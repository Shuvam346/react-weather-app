export default function About() {
  return (
    <section className="content-page">
      <p className="eyebrow">ABOUT SKYCAST</p>
      <h1>Weather information,<br /><span>without the clutter.</span></h1>
      <p>SkyCast is a simple React weather application that helps you check current conditions in five cities around the world.</p>
      <p>It is built with React, React Router, a reusable custom hook, and the free Open-Meteo weather API. No API key is required.</p>
      <div className="info-strip"><strong>Data source</strong><span>Open-Meteo · open-meteo.com</span></div>
    </section>
  );
}
