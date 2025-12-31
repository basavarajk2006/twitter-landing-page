export default function RightPanel() {
  return (
    <aside className="right">
      <div className="search-box">
        <input placeholder="Search X" />
      </div>
      <section className="trends-section">
        <h4>What's happening?!</h4>
        <div className="trend">
          <div className="trend-title">#React</div>
          <div className="trend-subtitle">3.2M Tweets</div>
        </div>
        <div className="trend">
          <div className="trend-title">#WebDevelopment</div>
          <div className="trend-subtitle">1.8M Tweets</div>
        </div>
        <div className="trend">
          <div className="trend-title">#NextJS</div>
          <div className="trend-subtitle">542K Tweets</div>
        </div>
      </section>
    </aside>
  );
}
