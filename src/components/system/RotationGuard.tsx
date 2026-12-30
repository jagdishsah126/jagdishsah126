// Shared by the seven rotating sites. Main hands off to Nature on fresh
// visits and comes last so refreshing the space edition restarts the cycle.
const SCRIPT = `(function () {
  try {
    if (location.pathname !== "/") return;

    var ua = navigator.userAgent || "";
    if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|whatsapp|linkedinbot|google-inspectiontool|go-http-client/i.test(ua)) return;

    var ORDER = [
      "https://nature.jagdishsah.com.np",
      "https://nocturne.jagdishsah.com.np",
      "https://workbench.jagdishsah.com.np",
      "https://legacy.jagdishsah.com.np",
      "https://swarm.jagdishsah.com.np",
      "https://postcard.jagdishsah.com.np",
      "https://jagdishsah.com.np"
    ];
    var current = ORDER.indexOf(location.origin);
    if (current === -1) return;

    var key = "__rotNature";
    var params = new URLSearchParams(location.search);
    var incoming = params.get("r");
    if (location.hostname === "swarm.jagdishsah.com.np" && params.has("preview")) return;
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
      // A direct visit to any edition already counts as its turn.
      sessionStorage.setItem(key, String(current + 1));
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
