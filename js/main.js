function MainModule(listingsID = "#listings") {
  const me = {};

  const listingsElement = document.querySelector(listingsID);
  
  function getListingCode(listing) {
    let superhost = "";
    if (listing.host_is_superhost === "t") {
      superhost = "Superhost: Yes";
    } else {
      superhost = "Superhost: No";
    }
    return `<div class="col-4">
  <div class="listing card">
    <img
      src="${listing.picture_url}"
    />
    <div class="card-body">
      <h2 class="card-title">${listing.name}</h2>
      <div>${listing.price}</div>
      <p class="card-text">
        ${listing.description}
      </p>
      <p>Hosted by ${listing.host_name}</p>
      <img
        src="${listing.host_picture_url}"
        class="host-picture"
      />
    </div>
    <p>${listing.amenities}</p>
    <p>${superhost}</p>
  </div>
  <!-- /card -->
  </div>
  `;
  }

  function redraw(listings) {
    listingsElement.innerHTML = "";
    // for (let i = 0; i < listings.length; i++) {
    //   listingsElement.innerHTML += getListingCode(listings[i]);
    // }

    // for (let listing of listings) {
    //   console.log("listing", listing );
    //   listingsElement.innerHTML += getListingCode(listing);
    // }

    listingsElement.innerHTML = listings.map(getListingCode).join("\n");
  }

  async function loadData() {
    const res = await fetch("./airbnb_sf_listings_500.json");
    const listings = await res.json();

    me.redraw(listings.slice(0, 50));
  }

  me.redraw = redraw;
  me.loadData = loadData;

  return me;
}

const main = MainModule();

main.loadData();
