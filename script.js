// DESTINATION DATA
var destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    country: "Indonesia",
    region: "asia",
    nights: 6,
    price: 55000,
    budgetType: "mid",
    tagline: "Beach • Nightlife",
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    name: "Paris, France",
    country: "France",
    region: "europe",
    nights: 5,
    price: 90000,
    budgetType: "luxury",
    tagline: "City • Culture",
    image:
      "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 3,
    name: "Dubai, UAE",
    country: "United Arab Emirates",
    region: "middle-east",
    nights: 4,
    price: 65000,
    budgetType: "mid",
    tagline: "Shopping • Skyline",
    image:
      "https://images.pexels.com/photos/2667680/pexels-photo-2667680.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 4,
    name: "Goa, India",
    country: "India",
    region: "india",
    nights: 3,
    price: 18000,
    budgetType: "budget",
    tagline: "Beach • Parties",
    image:
      "https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 5,
    name: "Manali, India",
    country: "India",
    region: "india",
    nights: 5,
    price: 25000,
    budgetType: "budget",
    tagline: "Mountains • Snow",
    image:
      "https://images.pexels.com/photos/1157255/pexels-photo-1157255.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 6,
    name: "Santorini, Greece",
    country: "Greece",
    region: "europe",
    nights: 5,
    price: 95000,
    budgetType: "luxury",
    tagline: "Sunset • Cliffs",
    image:
      "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

var destGrid = document.getElementById("dest-grid");
var emptyText = document.getElementById("empty-text");

var searchInput = document.getElementById("search-input");
var regionSelect = document.getElementById("region-select");
var budgetSelect = document.getElementById("budget-select");

// Render cards list
function renderDestinations(list) {
  destGrid.innerHTML = "";

  if (!list || list.length === 0) {
    emptyText.style.display = "block";
    return;
  }

  emptyText.style.display = "none";

  for (var i = 0; i < list.length; i++) {
    var d = list[i];

    var card = document.createElement("article");
    card.className = "dest-card";

    var imgDiv = document.createElement("div");
    imgDiv.className = "dest-img";
    imgDiv.style.backgroundImage = "url('" + d.image + "')";
    card.appendChild(imgDiv);

    var body = document.createElement("div");
    body.className = "dest-body";

    var topRow = document.createElement("div");
    topRow.className = "dest-tag-row";

    var chip = document.createElement("span");
    chip.className = "dest-chip";
    chip.textContent = d.country;

    var taglineSpan = document.createElement("span");
    taglineSpan.className = "dest-tagline";
    taglineSpan.textContent = d.tagline;

    topRow.appendChild(chip);
    topRow.appendChild(taglineSpan);

    var nameEl = document.createElement("h3");
    nameEl.className = "dest-name";
    nameEl.textContent = d.name;

    var metaEl = document.createElement("p");
    metaEl.className = "dest-meta";
    metaEl.textContent = d.nights + " nights • curated package";

    var footer = document.createElement("div");
    footer.className = "dest-footer";

    var priceEl = document.createElement("span");
    priceEl.className = "dest-price";
    priceEl.textContent = "₹" + d.price.toLocaleString("en-IN");

    var durationEl = document.createElement("span");
    durationEl.className = "dest-duration";
    durationEl.textContent = "Best for " + (d.nights + 1) + " days";

    footer.appendChild(priceEl);
    footer.appendChild(durationEl);

    body.appendChild(topRow);
    body.appendChild(nameEl);
    body.appendChild(metaEl);
    body.appendChild(footer);

    card.appendChild(body);
    destGrid.appendChild(card);
  }
}

// Apply filters
function applyFilters() {
  var searchText = searchInput.value.trim().toLowerCase();
  var regionValue = regionSelect.value;
  var budgetValue = budgetSelect.value;

  var filtered = [];

  for (var i = 0; i < destinations.length; i++) {
    var d = destinations[i];

    var matchesSearch =
      searchText === "" ||
      d.name.toLowerCase().indexOf(searchText) !== -1 ||
      d.country.toLowerCase().indexOf(searchText) !== -1;

    var matchesRegion =
      regionValue === "all" || d.region === regionValue;

    var matchesBudget =
      budgetValue === "all" || d.budgetType === budgetValue;

    if (matchesSearch && matchesRegion && matchesBudget) {
      filtered.push(d);
    }
  }

  renderDestinations(filtered);
}

// Event listeners
searchInput.oninput = applyFilters;
regionSelect.onchange = applyFilters;
budgetSelect.onchange = applyFilters;

// Initial render
renderDestinations(destinations);
