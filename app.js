// ==========================================
// MOCK DATABASE OF PROPERTY LISTINGS
// ==========================================
const listings = [
  {
    id: 1,
    title: "Eco Beachfront Villa",
    location: "Fethiye, Turkey",
    category: "beachfront",
    description: "Nestled directly on the Mediterranean coastline, this solar-powered sanctuary features panoramic ocean views, private beach access, and a custom infinity pool. Perfect for travelers seeking a generous canvas of ocean blue and serene privacy.",
    hostName: "Ayla",
    hostStatus: "Superhost",
    price: 245,
    rating: 4.88,
    reviewsCount: 142,
    cleaningFee: 85,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop"
    ],
    amenities: ["Private Beach Access", "Solar Infinity Pool", "High-speed Wi-Fi", "Dedicated Workspace", "Outdoor Rain Shower", "Kitchenette"]
  },
  {
    id: 2,
    title: "Alpine A-Frame Cabin",
    location: "Zermatt, Switzerland",
    category: "cabins",
    description: "A cozy timber A-frame retreat resting underneath the Matterhorn peak. Wake up to direct alpine views, soak in the wood-fired hot tub, and enjoy a curated fireplace loft designed to help you slow down.",
    hostName: "Lars",
    hostStatus: "Guest Favorite",
    price: 310,
    rating: 4.95,
    reviewsCount: 88,
    cleaningFee: 100,
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop"
    ],
    amenities: ["Wood-fired Hot Tub", "Stone Fireplace", "Mountain-view Deck", "Ski-in / Ski-out Access", "Espresso Machine", "Heated Floors"]
  },
  {
    id: 3,
    title: "Canopy Loft Treehouse",
    location: "Portland, Oregon",
    category: "treehouses",
    description: "Suspended 30 feet in the air amidst giant Douglas firs, this modern architectural treehouse offers floor-to-ceiling forest windows, a wrap-around cedar deck, and suspension bridge walkways.",
    hostName: "Julian",
    hostStatus: "Superhost",
    price: 180,
    rating: 4.79,
    reviewsCount: 210,
    cleaningFee: 60,
    images: [
      "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop"
    ],
    amenities: ["Suspension Bridge Access", "Skylight Bedroom Loft", "Cedar Balcony", "Marshall Bluetooth Speaker", "Organic Coffee Bar", "Firepit Area"]
  },
  {
    id: 4,
    title: "Desert Dome Oasis",
    location: "Joshua Tree, California",
    category: "desert",
    description: "An architectural dome structure offering an immersive star-gazing experience in the Mojave desert. Watch the Milky Way from your sky dome, cool off in the stock tank plunge pool, and gather under the desert stars.",
    hostName: "Kira",
    hostStatus: "Guest Favorite",
    price: 290,
    rating: 4.91,
    reviewsCount: 304,
    cleaningFee: 95,
    images: [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&auto=format&fit=crop"
    ],
    amenities: ["Stargazing Sky Dome", "Stock Tank Plunge Pool", "Outdoor Gas Firepit", "Hammock Pavilion", "Solar Power Grid", "Air Conditioning"]
  },
  {
    id: 5,
    title: "Lakeside Sunset Cottage",
    location: "Lake Kawaguchi, Japan",
    category: "lakeside",
    description: "A peaceful cottage sitting on the water's edge of Lake Kawaguchi. Offering clear views of Mt. Fuji, a private fishing dock, and traditional wood treatments blended with minimalist Scandinavian styling.",
    hostName: "Kenji",
    hostStatus: "Superhost",
    price: 215,
    rating: 4.86,
    reviewsCount: 92,
    cleaningFee: 75,
    images: [
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop"
    ],
    amenities: ["Private Fishing Dock", "Mt. Fuji Views", "Outdoor Onsen Bath", "Traditional Tatami Tea Room", "Kayaks Included", "Bose Audio System"]
  },
  {
    id: 6,
    title: "Mid-Century Luxury Loft",
    location: "Brooklyn, New York",
    category: "iconic",
    description: "A sprawling industrial loft located in DUMBO, Brooklyn. Featuring custom mid-century furnishings, exposed original brickwork, an art collector's gallery wall, and a terrace framing the Manhattan Bridge.",
    hostName: "Marcus",
    hostStatus: "Superhost",
    price: 350,
    rating: 4.82,
    reviewsCount: 176,
    cleaningFee: 120,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop"
    ],
    amenities: ["Private Skyline Terrace", "Exposed Brick Hearth", "Professional Kitchen", "Sonos Multi-room Sound", "Soaking Tub", "In-unit Washer/Dryer"]
  }
];

// Active State Trackers
let activeCategory = "all";
let savedListings = JSON.parse(localStorage.getItem("savedListings")) || [];
let activeListingDetail = null;

// ==========================================
// RENDERING SYSTEM & CAROUSEL UTILITIES
// ==========================================

const gridContainer = document.getElementById("property-grid");

function renderPropertyCards(filteredCategory = "all") {
  gridContainer.innerHTML = "";
  
  const displayListings = filteredCategory === "all" 
    ? listings 
    : listings.filter(item => item.category === filteredCategory);

  if (displayListings.length === 0) {
    gridContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--color-muted);">No listings available in this category yet.</div>`;
    return;
  }

  displayListings.forEach(property => {
    const isSaved = savedListings.includes(property.id);
    const card = document.createElement("div");
    card.className = "property-card";
    card.dataset.id = property.id;

    // Carousel Image HTML
    let imagesHtml = "";
    property.images.forEach(img => {
      imagesHtml += `<img src="${img}" alt="${property.title}" loading="lazy">`;
    });

    // Carousel Dot Indicators HTML
    let indicatorsHtml = "";
    property.images.forEach((_, idx) => {
      indicatorsHtml += `<div class="indicator ${idx === 0 ? 'active' : ''}" data-idx="${idx}"></div>`;
    });

    card.innerHTML = `
      <div class="image-container">
        <!-- Guest Favorite Tag -->
        ${property.hostStatus === "Guest Favorite" ? `<div class="guest-favorite-badge">Guest Favorite</div>` : ""}
        
        <!-- Wishlist Button -->
        <button class="wishlist-btn ${isSaved ? 'saved' : ''}" aria-label="Save to wishlist" onclick="event.stopPropagation(); toggleWishlist(${property.id})">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
            <path d="m16 28c7-4.73 14-10 14-17a6.78 6.78 0 0 0 -6.8-6.8c-3.47 0-5.63 2.12-7.2 4-1.57-1.88-3.73-4-7.2-4a6.78 6.78 0 0 0 -6.8 6.8c0 7 7 12.27 14 17z"/>
          </svg>
        </button>

        <!-- Carousel Images -->
        <div class="image-carousel" style="transform: translateX(0%);" data-current-idx="0">
          ${imagesHtml}
        </div>

        <!-- Carousel Navigation Controls -->
        ${property.images.length > 1 ? `
          <button class="carousel-btn prev" onclick="event.stopPropagation(); handleCarouselShift(this, -1)">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><path d="m20 8-8 8 8 8"/></svg>
          </button>
          <button class="carousel-btn next" onclick="event.stopPropagation(); handleCarouselShift(this, 1)">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><path d="m12 8 8 8-8 8"/></svg>
          </button>
        ` : ""}

        <!-- Carousel Indicators -->
        <div class="carousel-indicators">
          ${indicatorsHtml}
        </div>
      </div>

      <div class="property-info" onclick="openDetailView(${property.id})">
        <div class="info-row">
          <h3 class="property-title">${property.title}</h3>
          <div class="property-rating">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="12" height="12"><path d="M16 1.33l4.63 9.38 10.35 1.5-7.49 7.3 1.77 10.31-9.26-4.87-9.26 4.87 1.77-10.31-7.49-7.3 10.35-1.5z"/></svg>
            <span>${property.rating.toFixed(2)}</span>
          </div>
        </div>
        <p class="property-meta">${property.location}</p>
        <p class="property-price"><span>$${property.price}</span> night</p>
      </div>
    `;
    gridContainer.appendChild(card);
  });
}

function handleCarouselShift(btn, direction) {
  const container = btn.parentElement;
  const carousel = container.querySelector(".image-carousel");
  const indicators = container.querySelectorAll(".indicator");
  const totalImages = carousel.querySelectorAll("img").length;
  
  let currentIdx = parseInt(carousel.dataset.currentIdx) || 0;
  
  currentIdx += direction;
  
  if (currentIdx < 0) currentIdx = totalImages - 1;
  if (currentIdx >= totalImages) currentIdx = 0;
  
  carousel.dataset.currentIdx = currentIdx;
  carousel.style.transform = `translateX(-${currentIdx * 100}%)`;
  
  // Update indicator dots active class
  indicators.forEach((indicator, idx) => {
    if (idx === currentIdx) {
      indicator.classList.add("active");
    } else {
      indicator.classList.remove("active");
    }
  });
}

function toggleWishlist(propertyId) {
  const index = savedListings.indexOf(propertyId);
  if (index === -1) {
    savedListings.push(propertyId);
  } else {
    savedListings.splice(index, 1);
  }
  
  localStorage.setItem("savedListings", JSON.stringify(savedListings));
  
  // Find card and toggle CSS saved class directly
  const card = document.querySelector(`.property-card[data-id="${propertyId}"]`);
  if (card) {
    const heart = card.querySelector(".wishlist-btn");
    heart.classList.toggle("saved");
  }
}

// ==========================================
// DETAIL VIEW MODAL & BOOKING FORM ENGINE
// ==========================================

const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");

function openDetailView(propertyId) {
  const property = listings.find(item => item.id === propertyId);
  if (!property) return;
  
  activeListingDetail = property;
  document.body.style.overflow = "hidden"; // Disable background scrolling

  // Populate detail grid photos (up to 3)
  const detailImageGrid = document.getElementById("detail-image-grid");
  detailImageGrid.innerHTML = `
    <div class="detail-img-wrapper hero">
      <img src="${property.images[0]}" alt="${property.title}">
    </div>
    ${property.images[1] ? `
      <div class="detail-img-wrapper">
        <img src="${property.images[1]}" alt="${property.title}">
      </div>
    ` : ""}
    ${property.images[2] ? `
      <div class="detail-img-wrapper">
        <img src="${property.images[2]}" alt="${property.title}">
      </div>
    ` : `
      <div class="detail-img-wrapper">
        <img src="${property.images[0]}" alt="${property.title}" style="filter: brightness(0.85);">
      </div>
    `}
  `;

  // Populate Left Column Text Data
  document.getElementById("detail-title").innerText = property.title;
  document.getElementById("detail-subtitle").innerText = `${property.location} · ${property.reviewsCount} reviews`;
  document.getElementById("host-avatar-initial").innerText = property.hostName.charAt(0);
  document.getElementById("host-title").innerText = `Hosted by ${property.hostName}`;
  document.getElementById("host-meta").innerText = `${property.hostStatus}`;
  document.getElementById("detail-description-text").innerText = property.description;

  // Laurel Rating Badge Rendering
  const laurelContainer = document.getElementById("laurel-badge-container");
  laurelContainer.innerHTML = `
    <div class="laurel-wreath-wrapper">
      <svg class="laurel-wreath" viewBox="0 0 32 48" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 12c4 6 2 20 12 24m-12-24c4-1 8 2 8 8s-3 8-8 8m24-16c-4 6-2 20-12 24m12-24c-4-1-8 2-8 8s3 8 8 8"/></svg>
      <span class="laurel-rating-score">${property.rating.toFixed(2)}</span>
      <svg class="laurel-wreath" viewBox="0 0 32 48" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.5" style="transform: scaleX(-1);"><path d="M4 12c4 6 2 20 12 24m-12-24c4-1 8 2 8 8s-3 8-8 8m24-16c-4 6-2 20-12 24m12-24c-4-1-8 2-8 8s3 8 8 8"/></svg>
    </div>
    <div class="laurel-text">Guest Favorite</div>
  `;

  // Render Amenities list
  const amenitiesListContainer = document.getElementById("amenities-grid");
  amenitiesListContainer.innerHTML = "";
  property.amenities.forEach(amenity => {
    const row = document.createElement("div");
    row.className = "amenity-row";
    row.innerHTML = `
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="16" cy="16" r="12"/></svg>
      <span>${amenity}</span>
    `;
    amenitiesListContainer.appendChild(row);
  });

  // Populate Right Column Booking Details
  document.getElementById("res-night-price").innerText = `$${property.price}`;
  
  // Set default dates
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 5);

  const checkinInput = document.getElementById("res-checkin");
  const checkoutInput = document.getElementById("res-checkout");

  checkinInput.value = today.toISOString().split('T')[0];
  checkoutInput.value = nextWeek.toISOString().split('T')[0];

  calculateBookingFees();
  modalOverlay.style.display = "flex";
}

function closeDetailView() {
  modalOverlay.style.display = "none";
  document.body.style.overflow = ""; // Re-enable background scrolling
  activeListingDetail = null;
}

modalClose.addEventListener("click", closeDetailView);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeDetailView();
});

// Calculate Reservation Costs
function calculateBookingFees() {
  if (!activeListingDetail) return;

  const checkinVal = new Date(document.getElementById("res-checkin").value);
  const checkoutVal = new Date(document.getElementById("res-checkout").value);

  // Time diff calculations
  const diffTime = Math.abs(checkoutVal - checkinVal);
  let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (isNaN(diffDays) || diffDays <= 0) {
    diffDays = 1; // Safeguard fallback
  }

  const baseRate = activeListingDetail.price;
  const rawRent = baseRate * diffDays;
  const serviceFee = Math.round(rawRent * 0.12);
  const cleaning = activeListingDetail.cleaningFee;
  const total = rawRent + serviceFee + cleaning;

  document.getElementById("calc-rent-label").innerText = `$${baseRate} x ${diffDays} nights`;
  document.getElementById("calc-rent-total").innerText = `$${rawRent}`;
  document.getElementById("calc-clean-total").innerText = `$${cleaning}`;
  document.getElementById("calc-service-total").innerText = `$${serviceFee}`;
  document.getElementById("calc-overall-total").innerText = `$${total}`;
}

// Attach date inputs changes
document.getElementById("res-checkin").addEventListener("change", calculateBookingFees);
document.getElementById("res-checkout").addEventListener("change", calculateBookingFees);

function handleMockReservation() {
  if (!activeListingDetail) return;
  
  const guestCount = document.getElementById("res-guests").value;
  const total = document.getElementById("calc-overall-total").innerText;
  
  alert(`Reservation Confirmed! \nListing: ${activeListingDetail.title}\nGuests: ${guestCount}\nCost Total: ${total}\n\nThank you for booking with New-Name!`);
  closeDetailView();
}

// ==========================================
// CATEGORY CLICKS & BOOTSTRAPPING
// ==========================================

const categoryTabs = document.querySelectorAll(".category-tab");

categoryTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    categoryTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    
    activeCategory = tab.dataset.category;
    renderPropertyCards(activeCategory);
  });
});

// Boot page cards on load
document.addEventListener("DOMContentLoaded", () => {
  renderPropertyCards("all");
});
