// School map for aspirela.org. Coordinates come from OpenStreetMap geocoding of each CDE street address.
// Schools at the same or neighboring addresses share one dot with a stacked label.
(function () {
  var el = document.getElementById("school-map");
  if (!el || typeof L === "undefined") return;

  var PURPLE = "#6B2872";
  var TEAL = "#00A8A8";

  var sites = [
    { ll: [33.9770, -118.2337], dir: "right", color: TEAL,
      schools: [["Centennial", "6-8"]] },
    { ll: [33.97859, -118.23559], dir: "left", color: PURPLE,
      schools: [["Junior Collegiate", "TK-5"], ["Titan", "TK-5"]] },
    { ll: [33.9901, -118.2268], dir: "top", color: TEAL,
      schools: [["Pacific", "6-12"], ["Ollin", "6-12"]] },
    { ll: [33.9842, -118.1966], dir: "right", color: PURPLE,
      schools: [["Lugo", "TK-5"]] },
    { ll: [33.9459, -118.1900], dir: "right", color: PURPLE,
      schools: [["Firestone", "TK-5"], ["Gateway", "TK-5"]] },
    { ll: [33.9870, -118.2745], dir: "top", color: PURPLE,
      schools: [["Inskeep", "TK-6"], ["Tate", "TK-6"]] }
  ];

  var narrow = window.matchMedia("(max-width: 640px)").matches;
  var map = L.map(el, { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  var bounds = [];
  sites.forEach(function (site) {
    var html = site.schools.map(function (s) {
      return "<b>" + s[0] + '</b> <span class="grades">' + s[1] + "</span>";
    }).join("<br>");
    var dot = L.circleMarker(site.ll, {
      radius: narrow ? 10 : 8, color: "#ffffff", weight: 3, fillColor: site.color, fillOpacity: 1
    }).addTo(map);
    if (narrow) {
      // Phones are too narrow for ten always-on labels, so show a school on tap.
      dot.bindPopup(html, { className: "school-label-popup", closeButton: false });
    } else {
      dot.bindTooltip(html, {
        permanent: true, direction: site.dir, offset: site.dir === "top" ? [0, -6] : [site.dir === "left" ? -6 : 6, 0],
        className: "school-label", interactive: false
      });
    }
    bounds.push(site.ll);
  });

  map.fitBounds(bounds, { padding: [50, 50] });
})();
