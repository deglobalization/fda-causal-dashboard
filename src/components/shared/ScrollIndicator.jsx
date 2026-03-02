export default function ScrollIndicator() {
  return (
    <div className="hero__scroll scroll-bounce" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
