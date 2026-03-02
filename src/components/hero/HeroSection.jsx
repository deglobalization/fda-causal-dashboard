import ScrollIndicator from "../shared/ScrollIndicator";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-fade">
        <div className="hero__label">CAUSAL INFERENCE FRAMEWORK</div>
      </div>
      <div className="hero-fade">
        <h1 className="hero__title">FDA 사전 심사 승인 예측</h1>
      </div>
      <div className="hero-fade">
        <p className="hero__subtitle">인과적 추론 기법을 활용한 주가 영향 분석</p>
      </div>
      <div className="hero-fade">
        <div className="hero__divider gold-line" />
      </div>
      <div className="hero-fade">
        <div className="hero__tags">Event Study &middot; DID &middot; SCM &middot; RDD/IV</div>
      </div>
      <div className="hero-fade">
        <ScrollIndicator />
      </div>
    </section>
  );
}
