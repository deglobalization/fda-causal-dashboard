export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">FDA Causal Inference</div>
        <p className="footer__disclaimer">
          <strong>면책 조항:</strong> 본 대시보드는 인과적 추론 기법의 교육·연구 목적으로 제작된 시뮬레이션입니다.
          표시된 데이터는 합성(synthetic) 데이터이며, 실제 투자 결정의 근거로 사용해서는 안 됩니다.
          FDA 승인 확률은 공개 정보 기반의 추정치이며, 실제 결과와 다를 수 있습니다.
          투자에는 원금 손실의 위험이 수반됩니다. 전문 금융 자문을 구하시기 바랍니다.
        </p>
      </div>
    </footer>
  );
}
