(() => {
  let lang = "en";
  let liveData = null;
  let checkoutLinks = {};
  let activeSymbol = "BTCUSDT";
  let simMode = "normal";

  const I18N = {
    en: {
      nav_xray: "Live LiqXray",
      nav_radar: "Live Alt TOP 8",
      nav_graph: "Domino Graph",
      nav_releases: "Releases (3+1)",
      nav_cta: "Unlock Pro ($49)",
      hero_title: 'Perpetual Futures Liquidation X-Ray &amp; Cascade Terminal',
      hero_desc: "Zero dummy data. Every liquidation cluster, BTC→Alt domino simulation, 24H hit-rate audit, and Upbit listing alert updates live every 5 minutes from public Binance & Upbit feeds.",
      hero_btn_radar: "Live Alt TOP 8",
      hero_btn_buy: "Download Toolkits ($49–$169)",
      proof1: "Median error vs paid CoinAnk liquidation magnet ($44 on BTC)",
      proof2: "Autonomous 24H Liquidation Magnet Hit-Rate (zero lookahead)",
      proof3: "72H Liquidity Sweep Short across 45 coins × 166 days (0.20% fee)",
      proof4: "Upbit KRW-Promoted event study (125 events, net of funding)",
      xray_eyebrow: "LIVE FEED #1 · 5-MIN AUTONOMOUS LOOP",
      xray_title: "LiqXray — 0-Cost Liquidation Magnet Radar",
      xray_sub: "Reconstructed every 5 minutes from Binance Futures 1H klines & OI deltas (50x / 25x / 10x un-swept clusters).",
      xray_pro_hint: "Full 150-Coin Radar → Release #1 ($49)",
      leg_long: "Long Liquidation Magnets (Below)",
      leg_now: "Current Mark Price",
      leg_short: "Short Liquidation Magnets (Above)",
      radar_eyebrow: "LIVE FEED #2 & #3 · REAL-TIME CONVERSION RADAR",
      radar_title: "Sharpest Altcoin Liquidation Imbalances (Live TOP 8)",
      radar_sub: "Rank #1–#2 are open live below. Rank #3–#8 are masked server-side to protect Pro buyers — unlock all 150 pairs with LiqXray Pro.",
      r_sym: "Pair", r_skew: "Skew Ratio", r_bias: "Dominant Magnet", r_px: "Magnet Price", r_dist: "Distance",
      unlock_copy: "Want all 150 unmasked pairs + JSON feed + live CLI on your machine?",
      unlock_btn: "Unlock 150 Pairs ($49) →",
      upbit_eyebrow: "LIVE FEED #3 · UPBIT KRW EVENT MONITOR",
      upbit_title: "Upbit Listing & Promotion Tracker",
      upbit_desc: "Directly synced with our live Upbit KRW listing watcher (125-event empirical database).",
      graph_eyebrow: "GRAPH ENGINEERING · LIVE CORRELATION & DOMINO CASCADE",
      graph_title: "Live Market Liquidation Domino Graph",
      graph_sub: "Computed live from 72H 1H-return Pearson correlation & Beta vs BTC. Trigger a BTC liquidation sweep to see which altcoins detonate in domino.",
      sim_now: "Live State",
      sim_down: "Simulate BTC Long Sweep ↓",
      sim_up: "Simulate BTC Short Sweep ↑",
      loop_eyebrow: "LOOP ENGINEERING · SELF-PROVING AUDIT LEDGER",
      loop_title: "Autonomous Magnet Hit-Rate Proof Loop",
      th_sym: "Symbol", th_pred: "Predicted UTC", th_mags: "Target Magnets (Down / Up)", th_out: "Realized Outcome", th_res: "Resolved UTC",
      rel_eyebrow: "VERIFIED PRODUCTION RELEASES · ZERO DUMMY PACKAGES",
      rel_title: "3 Battle-Tested Releases + Complete Bundle",
      rel_sub: "Every package below is already compiled, sanitized (zero API keys / zero personal data), and verified on bare-metal Linux. Instant ZIP delivery via Gumroad.",
      p1_name: "LiqXray Pro (150-Coin Radar)",
      p1_desc: "Run our exact 0-cost synthetic liquidation magnet radar across 150 Binance Futures pairs with JSON export & zero dependencies.",
      p2_name: "72H Sweep & Vol-Target Engine",
      p2_desc: "Complete 48H/72H Liquidity Sweep scanner, BTC ATR Volatility Targeting overlay, plus the full 21-strategy backtest lab (79.7% WR, 5.0% MDD).",
      p3_name: "Empirical Quant Data Vault",
      p3_desc: "Original production datasets ready for ML Meta-Labeling & research — impossible to prompt-clone in 5 minutes.",
      b_all_name: "EdgeVault Complete Production Bundle",
      b_all_desc: "Get LiqXray Pro (150 coins) + 72H Liquidity Sweep & Vol-Target Engine + Full 147,000-Row Empirical Data Vault in one sanitized 2.95 MB archive.",
      btn_buy_now: "Buy Instant ZIP",
      btn_buy_bundle: "Get Complete Bundle ($169) →",
      legal: "Disclaimer: EdgeVault provides quantitative data feeds, historical research datasets, and educational software toolkits only. Nothing on this website constitutes financial advice, investment advisory, or trade signals. Cryptocurrency derivatives involve substantial risk of loss."
    },
    kr: {
      nav_xray: "실시간 LiqXray",
      nav_radar: "실시간 알트 TOP 8",
      nav_graph: "도미노 그래프",
      nav_releases: "실물 패키지 (3+1)",
      nav_cta: "Pro 잠금해제 ($49)",
      hero_title: '선물 청산 자석 엑스레이 &amp; 연쇄 도미노 터미널',
      hero_desc: "더미 데이터 0%. 모든 청산 자석 그래프, BTC→알트 도미노 시뮬레이터, 24H 자동 채점 적중률, 업비트 상장 감지가 매 5분 실데이터로 자동 갱신됩니다.",
      hero_btn_radar: "실시간 알트 TOP 8",
      hero_btn_buy: "실물 패키지 받기 ($49–$169)",
      proof1: "유료 CoinAnk 청산 자석 대비 오차율 (BTC 기준 $44 차이)",
      proof2: "무인 24H 청산 자석 도달 실측 적중률 (Lookahead 0%)",
      proof3: "72H 유동성 스윕 숏 45종목 × 166일 백테스트 (비용 0.20% 차감)",
      proof4: "업비트 원화 승격 125건 이벤트 실증 (펀딩비·수수료 차감)",
      xray_eyebrow: "LIVE 피드 #1 · 5분 무인 자동 갱신 루프",
      xray_title: "LiqXray — 0원 청산 자석 레이더",
      xray_sub: "바이낸스 선물 공개 1H 캔들과 OI 증감으로 50x/25x/10x 미소진 청산 구간을 매 5분 자동 복원합니다.",
      xray_pro_hint: "150종목 전체 레이더 → 패키지 #1 ($49)",
      leg_long: "아래쪽 롱 청산 자석",
      leg_now: "현재 마크 가격",
      leg_short: "위쪽 숏 청산 자석",
      radar_eyebrow: "LIVE 피드 #2 & #3 · 실시간 알트 기회 레이더",
      radar_title: "지금 청산 쏠림이 제일 심한 알트 LIVE TOP 8",
      radar_sub: "1~2위는 실시간 완전 공개됩니다. 3~8위는 Pro 구매자 보호를 위해 서버에서 마스킹 처리됩니다 — LiqXray Pro로 150종목 전체를 잠금 해제하세요.",
      r_sym: "종목", r_skew: "쏠림 비율", r_bias: "우세 청산 방향", r_px: "1등 자석 가격", r_dist: "거리",
      unlock_copy: "마스킹 없는 150종목 전체 + JSON 피드 + 로컬 실행 툴이 필요하신가요?",
      unlock_btn: "150종목 잠금해제 ($49) →",
      upbit_eyebrow: "LIVE 피드 #3 · 업비트 원화 상장 감시기",
      upbit_title: "업비트 상장·승격 실시간 트래커",
      upbit_desc: "서버에서 24시간 돌아가는 실제 업비트 원화 상장/승격 감시 피드와 직결됩니다.",
      graph_eyebrow: "그래프 엔지니어링 · 실시간 상관계수 & 연쇄 청산 도미노",
      graph_title: "실시간 시장 청산 도미노 그래프",
      graph_sub: "최근 72시간 1H 수익률 상관계수(r)·베타(β)로 실시간 계산됩니다. BTC 청산 돌파 시 어느 알트가 도미노로 연쇄 청산되는지 시뮬레이션해 보세요.",
      sim_now: "실시간 현재 상태",
      sim_down: "BTC 롱 청산 돌파 시뮬 ↓",
      sim_up: "BTC 숏 청산 돌파 시뮬 ↑",
      loop_eyebrow: "루프 엔지니어링 · 자가 채점 증명 장부",
      loop_title: "무인 청산 자석 적중률 자동 검증 루프",
      th_sym: "종목", th_pred: "예측 시각 (UTC)", th_mags: "예측 청산 자석 (아래 / 위)", th_out: "실제 채점 결과", th_res: "도달 시각 (UTC)",
      rel_eyebrow: "검증 완료 실물 출고 패키지 · 더미 0%",
      rel_title: "실물 출고 패키지 3종 + 올인원 번들",
      rel_sub: "모든 패키지는 API 키·개인정보가 100% 제거된 실제 빌드 ZIP으로 준비 완료되었습니다. Gumroad 결제 즉시 다운로드.",
      p1_name: "LiqXray Pro (150종목 레이더)",
      p1_desc: "유료 청산맵 대신 내 PC/서버에서 150종목 미소진 청산 자석을 0원으로 스캔하는 무의존 파이썬 패키지.",
      p2_name: "72H 유동성 스윕 & 변동성 타겟팅 엔진",
      p2_desc: "48/72H 유동성 스윕 스캐너 + BTC ATR 변동성 리스크 반감 모듈 + 21개 전략 재현 백테스트 랩 포함.",
      p3_name: "실증 퀀트 데이터 금고 (14.7만 행 전체)",
      p3_desc: "AI가 5분 만에 복제 못 하는 실전 채점·파생·온체인·업비트 이벤트 오리지널 DB 전체 패키지.",
      b_all_name: "EdgeVault 올인원 실물 번들 (3종 전체)",
      b_all_desc: "LiqXray Pro(150종목) + 72H 스윕 엔진 + 14.7만 행 실증 데이터 금고 전체를 2.95 MB 클린 번들 1개로 즉시 다운로드.",
      btn_buy_now: "즉시 ZIP 구매",
      btn_buy_bundle: "올인원 번들 구매 ($169) →",
      legal: "면책 고지: EdgeVault는 정량 데이터 피드, 과거 리서치 데이터셋, 교육용 소프트웨어 툴킷만 제공합니다. 본 사이트의 어떤 내용도 투자 자문·리딩·매매 신호가 아닙니다. 암호화폐 파생상품 거래에는 원금 손실 위험이 따릅니다."
    }
  };

  function fmtPx(v) {
    if (v === null || v === undefined) return "-";
    const a = Math.abs(v);
    if (a >= 100) return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (a >= 1) return v.toLocaleString("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 4 });
    return v.toLocaleString("en-US", { minimumFractionDigits: 5, maximumFractionDigits: 6 });
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k]) el.innerHTML = I18N[lang][k];
    });
    document.getElementById("langToggle").textContent = lang === "en" ? "한국어" : "English";
    if (liveData) {
      const reg = liveData.regime || {};
      document.getElementById("regimePill").textContent = lang === "en" ? reg.label_en : reg.label_kr;
      if (liveData.loop_proof) {
        document.getElementById("liveHitVal").textContent = `${liveData.loop_proof.hit_rate_pct}% Live`;
      }
      renderXray();
      renderAltTop8();
      renderUpbitLive();
      renderCascadeGraph();
      renderLoopProof();
    }
    bindCheckoutLinks();
  }

  function bindCheckoutLinks() {
    document.querySelectorAll(".checkout-link").forEach((a) => {
      const key = a.getAttribute("data-key");
      const url = checkoutLinks[key];
      if (url && url.startsWith("http")) {
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.classList.remove("pending-link");
        a.onclick = null;
      } else {
        a.href = "#releases";
        a.classList.add("pending-link");
        a.onclick = (e) => {
          e.preventDefault();
          alert(lang === "en"
            ? "Gumroad checkout URL for this release is being linked. Check back shortly!"
            : "해당 실물 ZIP 패키지의 Gumroad 결제 링크 연동 직전입니다. checkout_links.json에 URL 입력 즉시 활성화됩니다!");
        };
      }
    });
  }

  function renderTabs() {
    const wrap = document.getElementById("symbolTabs");
    wrap.innerHTML = "";
    (liveData.symbols || []).forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sym-tab" + (s.symbol === activeSymbol ? " active" : "");
      const sign = s.chg_24h_pct >= 0 ? "+" : "";
      btn.innerHTML = `${s.base} <span class="${s.chg_24h_pct >= 0 ? "up" : "dn"}">${sign}${s.chg_24h_pct}%</span>`;
      btn.onclick = () => { activeSymbol = s.symbol; renderTabs(); renderXray(); };
      wrap.appendChild(btn);
    });
  }

  function renderXray() {
    if (!liveData) return;
    const item = (liveData.symbols || []).find((s) => s.symbol === activeSymbol) || liveData.symbols[0];
    if (!item) return;
    document.getElementById("xrayUpdated").textContent = (lang === "en" ? "Loop Sync: " : "자동 갱신: ") + liveData.updated_utc;
    const ts = item.top_short, tl = item.top_long;
    document.getElementById("xrayMetrics").innerHTML = `
      <div class="xm-box"><div class="xm-lbl">${item.symbol} ${lang === "en" ? "Price" : "현재가"}</div><div class="xm-val mono">$${fmtPx(item.price)}</div></div>
      <div class="xm-box"><div class="xm-lbl">${lang === "en" ? "Top Short Magnet (Above)" : "위쪽 1등 숏 청산 자석"}</div><div class="xm-val mono dn">${ts ? `$${fmtPx(ts.price)} (+${ts.pct}%)` : "-"}</div></div>
      <div class="xm-box"><div class="xm-lbl">${lang === "en" ? "Top Long Magnet (Below)" : "아래쪽 1등 롱 청산 자석"}</div><div class="xm-val mono accent-cyan">${tl ? `$${fmtPx(tl.price)} (${tl.pct}%)` : "-"}</div></div>
      <div class="xm-box"><div class="xm-lbl">${lang === "en" ? "Short / Long Liq Ratio" : "위/아래 청산 비율"}</div><div class="xm-val mono">${item.short_vs_long}x <span class="muted" style="font-size:12px">FR ${item.funding_pct >= 0 ? "+" : ""}${item.funding_pct}%</span></div></div>
    `;
    drawLiqGraph(item);
  }

  function drawLiqGraph(item) {
    const svg = document.getElementById("liqGraph");
    const W = 960, H = 320, padL = 42, padR = 24, padT = 28, padB = 46;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const allBins = [
      ...(item.long_bins || []).map((b) => ({ ...b, side: "LONG" })),
      ...(item.short_bins || []).map((b) => ({ ...b, side: "SHORT" }))
    ].sort((a, b) => a.pct - b.pct);
    const maxUsd = Math.max(...allBins.map((b) => b.usd_m), 1);
    const xOf = (pct) => padL + ((pct + 12) / 24) * plotW;
    const yOf = (usd) => padT + plotH - (usd / maxUsd) * plotH;
    let out = "";
    [0.25, 0.5, 0.75, 1.0].forEach((f) => {
      const y = padT + plotH * (1 - f);
      out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#1c2a44" stroke-dasharray="3 3" />`;
      out += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="10">${(maxUsd * f).toFixed(0)}M</text>`;
    });
    const barW = Math.max(10, Math.min(22, plotW / Math.max(allBins.length + 4, 18)));
    allBins.forEach((b) => {
      const x = xOf(b.pct) - barW / 2, y = yOf(b.usd_m), h = padT + plotH - y;
      const fill = b.side === "LONG" ? "#00d084" : "#f6465d";
      const isPeak = (b.side === "LONG" && item.top_long && b.price === item.top_long.price) ||
                     (b.side === "SHORT" && item.top_short && b.price === item.top_short.price);
      out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="1" fill="${fill}" opacity="${isPeak ? 0.98 : 0.55}"><title>${b.side} Liq @ $${fmtPx(b.price)} (${b.pct}%) · $${b.usd_m}M</title></rect>`;
      if (isPeak) {
        out += `<text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(14, y - 6).toFixed(1)}" text-anchor="middle" fill="${b.side === "LONG" ? "#00d084" : "#f6465d"}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">$${fmtPx(b.price)} (${b.pct >= 0 ? "+" : ""}${b.pct}%)</text>`;
      }
    });
    const cx = xOf(0);
    out += `<line x1="${cx}" y1="${padT - 8}" x2="${cx}" y2="${padT + plotH}" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4" />`;
    out += `<rect x="${cx - 48}" y="${padT + plotH + 6}" width="96" height="22" rx="6" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" />`;
    out += `<text x="${cx}" y="${padT + plotH + 21}" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="800">$${fmtPx(item.price)}</text>`;
    [-10, -5, 5, 10].forEach((p) => {
      out += `<text x="${xOf(p)}" y="${padT + plotH + 22}" text-anchor="middle" fill="#64748b" font-size="11">${p > 0 ? "+" : ""}${p}%</text>`;
    });
    svg.innerHTML = out;
  }

  function renderAltTop8() {
    const body = document.getElementById("altTop8Body");
    const rows = (liveData && liveData.alt_imbalance_top8) || [];
    body.innerHTML = rows.map((r) => {
      const biasCls = r.bias === "SHORT_MAGNET" ? "badge-hit-s" : "badge-hit-l";
      const biasTxt = r.bias === "SHORT_MAGNET"
        ? (lang === "en" ? "SHORT MAGNET ↑" : "위쪽 숏 자석 ↑")
        : (lang === "en" ? "LONG MAGNET ↓" : "아래쪽 롱 자석 ↓");
      if (!r.locked) {
        return `<tr>
          <td class="mono accent-cyan"><b>#${r.rank}</b></td>
          <td><b>${r.symbol}</b> <span class="muted mono">$${fmtPx(r.price)}</span></td>
          <td class="mono"><b>${r.skew}x</b></td>
          <td><span class="${biasCls}">${biasTxt}</span></td>
          <td class="mono"><b>$${fmtPx(r.mag_px)}</b></td>
          <td class="mono">${r.mag_pct >= 0 ? "+" : ""}${r.mag_pct}%</td>
        </tr>`;
      }
      return `<tr>
        <td class="mono muted">#${r.rank}</td>
        <td><span class="lock-pill">PRO LOCKED</span> <span class="blur-cell mono">XXXXUSDT</span></td>
        <td class="mono"><b>${r.skew}x</b></td>
        <td><span class="${biasCls}">${biasTxt}</span></td>
        <td class="blur-cell mono">$0.00000</td>
        <td class="mono">${r.mag_pct >= 0 ? "+" : ""}${r.mag_pct}%</td>
      </tr>`;
    }).join("");
  }

  function renderUpbitLive() {
    const box = document.getElementById("upbitLiveBox");
    const u = liveData && liveData.upbit_live;
    if (!u) {
      box.innerHTML = `<div class="upbit-row muted">Syncing Upbit feed...</div>`;
      return;
    }
    const openHtml = (u.open || []).length
      ? u.open.map((o) => `<div class="upbit-row">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <b>${o.market} (${o.sym})</b>
            <span class="badge-hit-s">${o.cls} LIVE</span>
          </div>
          <div class="mono muted" style="margin-top:4px">${lang === "en" ? "Day+1 Ref Entry" : "익일 기준가"}: $${fmtPx(o.entry)}</div>
        </div>`).join("")
      : `<div class="upbit-row muted">${lang === "en" ? "No active listing event today — watcher armed 24/7." : "현재 진행 중인 상장 이벤트 없음 (24시간 감시 중)"}</div>`;

    box.innerHTML = `
      ${openHtml}
      <div class="upbit-row">
        <div class="xm-lbl">${lang === "en" ? "EMPIRICAL EDGE (UPBIT PROMOTED)" : "실증 엣지 (업비트 원화 승격)"}</div>
        <div class="xm-val accent-amber" style="font-size:16px">${u.promoted_wr}% WR · +${u.promoted_mean_pct}% / trade</div>
        <div class="muted" style="font-size:12px;margin-top:3px">${lang === "en" ? `n=${u.promoted_n} promoted events (all ${u.all_n} events: +${u.all_mean_pct}%)` : `승격 ${u.promoted_n}건 실증 (전체 ${u.all_n}건 평균 +${u.all_mean_pct}%)`}</div>
      </div>
      <div class="mono muted" style="font-size:11px">${lang === "en" ? "Watcher Sync:" : "감시 갱신:"} ${u.generated_at || "-"}</div>
    `;
  }

  function renderCascadeGraph() {
    const svg = document.getElementById("cascadeSvg");
    const banner = document.getElementById("cascadeBanner");
    if (!liveData || !liveData.cascade_graph) return;
    const cg = liveData.cascade_graph;
    const nodes = cg.nodes || [];
    const btc = nodes.find((n) => n.id === "BTCUSDT");
    const alts = nodes.filter((n) => n.id !== "BTCUSDT");
    if (!btc) return;
    const btcPos = { x: 145, y: 170 };
    const altPositions = [{ x: 560, y: 48 }, { x: 820, y: 82 }, { x: 560, y: 170 }, { x: 820, y: 248 }, { x: 560, y: 292 }];
    let out = `<defs>
      <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#475266" /></marker>
      <marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#f6465d" /></marker>
      <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#00d084" /></marker>
    </defs>`;
    let triggeredAlts = [];
    alts.forEach((a, idx) => {
      const pos = altPositions[idx % altPositions.length];
      const isTrig = (simMode === "down" && a.domino_down) || (simMode === "up" && a.domino_up);
      if (isTrig) triggeredAlts.push(a.base);
      const stroke = simMode === "down" ? (a.domino_down ? "#f6465d" : "#1e232d") : simMode === "up" ? (a.domino_up ? "#00d084" : "#1e232d") : "#364054";
      const sw = Math.max(1.2, Math.abs(a.corr_btc) * 3.2);
      const marker = simMode === "down" && a.domino_down ? "url(#arrR)" : (simMode === "up" && a.domino_up ? "url(#arrG)" : "url(#arrC)");
      const mx = (btcPos.x + 85 + pos.x - 85) / 2, my = (btcPos.y + pos.y) / 2;
      out += `<line x1="${btcPos.x + 82}" y1="${btcPos.y}" x2="${pos.x - 82}" y2="${pos.y}" stroke="${stroke}" stroke-width="${sw.toFixed(1)}" ${isTrig ? 'stroke-dasharray="5 3"' : 'opacity="0.7"'} marker-end="${marker}" />`;
      out += `<rect x="${mx - 42}" y="${my - 10}" width="84" height="19" rx="2" fill="#060709" stroke="${stroke}" stroke-width="1" />`;
      out += `<text x="${mx}" y="${my + 3}" text-anchor="middle" fill="#a8b0be" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">r=${a.corr_btc} β=${a.beta_btc}</text>`;
    });
    const btcStroke = simMode === "down" ? "#f6465d" : (simMode === "up" ? "#00d084" : "#f0b90b");
    const btcSub = simMode === "down" ? `SWEEP ↓ ${cg.btc_down_trigger.pct}% ($${fmtPx(cg.btc_down_trigger.price)})`
                 : simMode === "up" ? `SWEEP ↑ +${cg.btc_up_trigger.pct}% ($${fmtPx(cg.btc_up_trigger.price)})`
                 : `Mark $${fmtPx(btc.price)} · Whale ${btc.whale_ls}x`;
    out += `<g class="arch-node" data-sym="BTCUSDT" transform="translate(${btcPos.x - 85}, ${btcPos.y - 45})">
      <rect width="170" height="90" rx="3" style="stroke:${btcStroke};stroke-width:1.5;fill:#0c0e12" />
      <text x="85" y="26" text-anchor="middle" fill="${btcStroke}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">HUB // BTCUSDT</text>
      <text x="85" y="51" text-anchor="middle" fill="#f5f7fa" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700">$${fmtPx(btc.price)}</text>
      <text x="85" y="72" text-anchor="middle" fill="#7c8594" font-family="JetBrains Mono, monospace" font-size="10">${btcSub}</text>
    </g>`;
    alts.forEach((a, idx) => {
      const pos = altPositions[idx % altPositions.length];
      const isTrig = (simMode === "down" && a.domino_down) || (simMode === "up" && a.domino_up);
      const border = simMode === "down" && a.domino_down ? "#f6465d" : simMode === "up" && a.domino_up ? "#00d084" : "#1e232d";
      const bg = isTrig ? (simMode === "down" ? "rgba(246,70,93,0.12)" : "rgba(0,208,132,0.12)") : "#0c0e12";
      const line2 = simMode === "down" ? `Proj ${a.proj_down_pct}% vs Liq ${a.top_long_pct}%`
                  : simMode === "up" ? `Proj +${a.proj_up_pct}% vs Liq +${a.top_short_pct}%`
                  : `↓${a.top_long_pct}% / ↑+${a.top_short_pct}%`;
      const badge = isTrig ? (lang === "en" ? "DOMINO DETONATED" : "연쇄 청산 폭발") : `Whale ${a.whale_ls}x`;
      out += `<g class="arch-node" data-sym="${a.id}" transform="translate(${pos.x - 82}, ${pos.y - 34})">
        <rect width="164" height="68" rx="3" style="stroke:${border};stroke-width:${isTrig ? 1.8 : 1};fill:${bg}" />
        <text x="82" y="21" text-anchor="middle" fill="#eceef2" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">${a.base} <tspan fill="#7c8594" font-size="10">$${fmtPx(a.price)}</tspan></text>
        <text x="82" y="39" text-anchor="middle" fill="#a8b0be" font-family="JetBrains Mono, monospace" font-size="9.5">${line2}</text>
        <text x="82" y="56" text-anchor="middle" fill="${isTrig ? border : "#7c8594"}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">${badge}</text>
      </g>`;
    });
    svg.innerHTML = out;
    svg.querySelectorAll(".arch-node[data-sym]").forEach((el) => {
      el.onclick = () => { activeSymbol = el.getAttribute("data-sym"); renderTabs(); renderXray(); document.getElementById("xray").scrollIntoView({ behavior: "smooth" }); };
    });
    if (simMode === "normal") {
      banner.innerHTML = lang === "en"
        ? `<div><b>Live Correlation Topology:</b> Click any coin node to inspect its LiqXray chart, or trigger a BTC Sweep Simulation above.</div>`
        : `<div><b>실시간 상관관계 그래프:</b> 코인 노드를 클릭하면 LiqXray 차트로 이동하며, 상단 버튼으로 BTC 연쇄 청산 도미노를 시뮬레이션합니다.</div>`;
    } else if (simMode === "down") {
      banner.innerHTML = lang === "en"
        ? `<div><b class="dn">BTC Long Sweep ↓ ($${fmtPx(cg.btc_down_trigger.price)}, ${cg.btc_down_trigger.pct}%):</b> Domino detonation → <b>${triggeredAlts.length ? triggeredAlts.join(", ") : "None"}</b></div>`
        : `<div><b class="dn">BTC 롱 청산 돌파 시 ($${fmtPx(cg.btc_down_trigger.price)}, ${cg.btc_down_trigger.pct}%):</b> 연쇄 청산 예상 → <b>${triggeredAlts.length ? triggeredAlts.join(", ") : "없음"}</b></div>`;
    } else {
      banner.innerHTML = lang === "en"
        ? `<div><b class="up">BTC Short Sweep ↑ ($${fmtPx(cg.btc_up_trigger.price)}, +${cg.btc_up_trigger.pct}%):</b> Domino short squeeze → <b>${triggeredAlts.length ? triggeredAlts.join(", ") : "None"}</b></div>`
        : `<div><b class="up">BTC 숏 청산 돌파 시 ($${fmtPx(cg.btc_up_trigger.price)}, +${cg.btc_up_trigger.pct}%):</b> 연쇄 숏 스퀴즈 예상 → <b>${triggeredAlts.length ? triggeredAlts.join(", ") : "없음"}</b></div>`;
    }
  }

  function renderLoopProof() {
    if (!liveData || !liveData.loop_proof) return;
    const lp = liveData.loop_proof;
    document.getElementById("loopStats").innerHTML = `
      <span class="ls-pill accent-green">${lang === "en" ? "Magnet Hit Rate" : "자석 도달 적중률"}: ${lp.hit_rate_pct}% (${lp.total_hits}/${lp.total_scored})</span>
      <span class="ls-pill accent-cyan">${lang === "en" ? "Live Forward Tracking" : "실시간 추적 중"}: ${lp.live_tracking}</span>
    `;
    document.getElementById("loopBody").innerHTML = (lp.recent_events || []).map((e) => {
      const cls = e.outcome === "HIT_LONG_MAGNET" ? "badge-hit-l" : e.outcome === "HIT_SHORT_MAGNET" ? "badge-hit-s" : "badge-exp";
      const lbl = e.outcome === "HIT_LONG_MAGNET" ? (lang === "en" ? "HIT LONG MAGNET" : "롱 자석 적중")
                : e.outcome === "HIT_SHORT_MAGNET" ? (lang === "en" ? "HIT SHORT MAGNET" : "숏 자석 적중")
                : (lang === "en" ? "EXPIRED (24H)" : "24H 미도달");
      return `<tr>
        <td><b>${e.symbol}</b></td>
        <td class="mono muted">${e.pred_utc.replace("T", " ").slice(5, 16)}</td>
        <td class="mono">${e.long_mag ? "$" + fmtPx(e.long_mag) : "-"} / ${e.short_mag ? "$" + fmtPx(e.short_mag) : "-"}</td>
        <td><span class="${cls}">${lbl}</span></td>
        <td class="mono muted">${e.resolved_utc.replace("T", " ").slice(5, 16)}</td>
      </tr>`;
    }).join("");
  }

  function bindEvents() {
    document.getElementById("langToggle").onclick = () => { lang = lang === "en" ? "kr" : "en"; applyI18n(); };
    const setSim = (mode, btnId) => {
      simMode = mode;
      ["simNormal", "simDown", "simUp"].forEach((id) => document.getElementById(id).classList.remove("active"));
      document.getElementById(btnId).classList.add("active");
      renderCascadeGraph();
    };
    document.getElementById("simNormal").onclick = () => setSim("normal", "simNormal");
    document.getElementById("simDown").onclick = () => setSim("down", "simDown");
    document.getElementById("simUp").onclick = () => setSim("up", "simUp");
  }

  async function init() {
    bindEvents();
    try {
      const [xRes, cRes] = await Promise.all([
        fetch("https://45.63.126.154.nip.io/edgevault/data/live_xray.json?t=" + Date.now()).catch(() => fetch("data/live_xray.json?t=" + Date.now())),
        fetch("data/checkout_links.json?t=" + Date.now()).catch(() => null)
      ]);
      liveData = await xRes.json();
      if (cRes && cRes.ok) checkoutLinks = await cRes.json();
      if (liveData.symbols && liveData.symbols.length) {
        activeSymbol = liveData.symbols[0].symbol;
        renderTabs();
      }
      applyI18n();
    } catch (e) {
      document.getElementById("xrayUpdated").textContent = "Feed offline";
    }
  }

  init();
})();
