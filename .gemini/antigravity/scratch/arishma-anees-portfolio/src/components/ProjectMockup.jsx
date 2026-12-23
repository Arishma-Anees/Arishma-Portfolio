export default function ProjectMockup({ type }) {
  switch (type) {
    case 'fashion':
      return (
        <div className="mockup-canvas mockup-fashion" aria-hidden="true">
          <div className="mockup-browser-bar">
            <span /><span /><span />
            <div className="mockup-url">arish-attire.shop</div>
          </div>
          <div className="mockup-fashion-body">
            <div className="mockup-fashion-hero">
              <div className="mockup-pill-tag">NEW COLLECTION</div>
              <div className="mockup-line lg" />
              <div className="mockup-line sm" />
              <div className="mockup-btn-pill" />
            </div>
            <div className="mockup-fashion-cards">
              <div className="mockup-dress-card">
                <div className="mockup-swatch s1" />
                <div className="mockup-line xs" />
              </div>
              <div className="mockup-dress-card">
                <div className="mockup-swatch s2" />
                <div className="mockup-line xs" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'health':
      return (
        <div className="mockup-canvas mockup-health" aria-hidden="true">
          <div className="mockup-browser-bar">
            <span /><span /><span />
            <div className="mockup-url">covid-19-portal</div>
          </div>
          <div className="mockup-health-body">
            <div className="mockup-kpi-row">
              <div className="mockup-kpi"><span className="kpi-dot cyan" /><div className="mockup-line xs" /></div>
              <div className="mockup-kpi"><span className="kpi-dot lav" /><div className="mockup-line xs" /></div>
              <div className="mockup-kpi"><span className="kpi-dot cyan" /><div className="mockup-line xs" /></div>
            </div>
            <div className="mockup-chart-bars">
              <span style={{ height: '42%' }} />
              <span style={{ height: '68%' }} />
              <span style={{ height: '90%' }} />
              <span style={{ height: '58%' }} />
              <span style={{ height: '76%' }} />
              <span style={{ height: '48%' }} />
            </div>
          </div>
        </div>
      );

    case 'legal':
      return (
        <div className="mockup-canvas mockup-legal" aria-hidden="true">
          <div className="mockup-browser-bar">
            <span /><span /><span />
            <div className="mockup-url">legal-counsel</div>
          </div>
          <div className="mockup-legal-body">
            <div className="mockup-legal-crest">§</div>
            <div className="mockup-line md" />
            <div className="mockup-line sm" />
            <div className="mockup-legal-cols">
              <div className="mockup-legal-box" />
              <div className="mockup-legal-box" />
            </div>
          </div>
        </div>
      );

    case 'travel':
      return (
        <div className="mockup-canvas mockup-travel" aria-hidden="true">
          <div className="mockup-browser-bar">
            <span /><span /><span />
            <div className="mockup-url">wandernest.travel</div>
          </div>
          <div className="mockup-travel-body">
            <div className="mockup-travel-map">
              <div className="map-pin p1" />
              <div className="map-pin p2" />
              <div className="map-route" />
            </div>
            <div className="mockup-travel-sidebar">
              <div className="mockup-line sm" />
              <div className="mockup-travel-card" />
              <div className="mockup-travel-card" />
            </div>
          </div>
        </div>
      );

    case 'desktop':
      return (
        <div className="mockup-canvas mockup-desktop" aria-hidden="true">
          <div className="mockup-window-bar">
            <span className="win-title">ConnectionManager.exe</span>
            <div className="win-controls"><span /><span /><span /></div>
          </div>
          <div className="mockup-desktop-body">
            <div className="mockup-sidebar-nav">
              <div className="mockup-line xs" />
              <div className="mockup-line xs" />
              <div className="mockup-line xs" />
            </div>
            <div className="mockup-table-grid">
              <div className="mockup-table-row head" />
              <div className="mockup-table-row" />
              <div className="mockup-table-row" />
              <div className="mockup-table-row" />
            </div>
          </div>
        </div>
      );

    case 'events':
    default:
      return (
        <div className="mockup-canvas mockup-events" aria-hidden="true">
          <div className="mockup-browser-bar">
            <span /><span /><span />
            <div className="mockup-url">event-hub.app</div>
          </div>
          <div className="mockup-events-body">
            <div className="mockup-events-top">
              <div className="mockup-pill-tag">LIVE SCHEDULE</div>
              <div className="mockup-avatar-stack">
                <span /><span /><span />
              </div>
            </div>
            <div className="mockup-booth-grid">
              <div className="mockup-booth active">Booth A1</div>
              <div className="mockup-booth">Booth B4</div>
              <div className="mockup-booth">Session Hall</div>
            </div>
          </div>
        </div>
      );
  }
}
