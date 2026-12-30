/**
 * Keep the same guard on all seven portfolio sites. Glass is independent.
 * The first visit stays on the requested site (main's middleware starts phones
 * on legacy with r=0). Subsequent homepage loads rotate in the order below.
 * Keep main immediately before legacy so desktop and mobile follow the same cycle.
 *
 * sessionStorage is scoped to one tab and origin. Pass a one-based position in
 * ?r= across origins, consume it before paint and keep the remaining URL intact.
 */
const SCRIPT = `(function () {
  try {
    if (location.pathname !== "/") return;

    var ua = navigator.userAgent || "";
    if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|whatsapp|linkedinbot|google-inspectiontool|headlesschrome|curl|wget|python-requests|axios|node-fetch|go-http-client/i.test(ua)) return;

    var ORDER = [
      "https://swarm.jagdishsah.com.np",
      "https://postcard.jagdishsah.com.np",
      "https://nature.jagdishsah.com.np",
      "https://nocturne.jagdishsah.com.np",
      "https://workbench.jagdishsah.com.np",
      "https://jagdishsah.com.np",
      "https://legacy.jagdishsah.com.np"
    ];
    var current = ORDER.indexOf(location.origin);
    if (current === -1) return;

    var key = "__rot";
    var params = new URLSearchParams(location.search);
    var incoming = params.get("r");
    var stored = null;
    try { stored = sessionStorage.getItem(key); } catch (e) {}

    function valid(value) {
      return value !== null && /^\\d+$/.test(value) && Number.isSafeInteger(Number(value));
    }

    if (valid(incoming)) {
      // A handoff is already at its destination. Use the receiving site's
      // position so old and new deployments cannot bounce a tab back and forth.
      var position = Number(incoming) === 0 ? 0 : current + 1;
      try { sessionStorage.setItem(key, String(position)); } catch (e) {}
      params.delete("r");
      var query = params.toString();
      history.replaceState(history.state, "", "/" + (query ? "?" + query : "") + location.hash);
      return;
    }

    if (!valid(stored)) {
      // A direct visit to the first site already counts as its turn.
      sessionStorage.setItem(key, current === 0 ? "1" : "0");
      return;
    }

    var next = Number(stored) % ORDER.length;
    // Advance here too, in case someone revisits this origin directly.
    try { sessionStorage.setItem(key, String(next + 1)); } catch (e) {}
    if (next === current) return;
    params.set("r", String(next + 1));
    location.replace(ORDER[next] + "/?" + params.toString() + location.hash);
  } catch (e) {
    // If browser storage or navigation is blocked, leave this page usable.
  }
})();`;

export default function RotationGuard() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
