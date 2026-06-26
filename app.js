// ==========================================
// MOCK DATABASE OF APPAREL PRODUCTS
// ==========================================
const listings = [
  {
    id: 1,
    title: "Structured Linen Blazer",
    location: "Summer '26 Collection",
    category: "blazers",
    description: "Tailored to a structured silhouette from premium mid-weight linen, this signature blazer combines seasonal breathability with a sharp contour. Features clean horn-effect buttons, double-vented back folds, and an unlined interior for comfortable drape.",
    hostName: "Marcus",
    hostStatus: "Lead Product Designer",
    price: 245,
    rating: 4.88,
    reviewsCount: 182,
    cleaningFee: 10, // Used as default shipping flat rate
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548624149-f7b31603f13f?w=800&auto=format&fit=crop"
    ],
    amenities: ["100% Belgian Linen", "Horn-effect Buttons", "Double-vented back", "Structured shoulder pads", "Internal utility pocket", "Dry clean only"]
  },
  {
    id: 2,
    title: "Classic Trench Coat",
    location: "Summer '26 Collection",
    category: "new-in",
    description: "Constructed from tightly woven organic cotton gabardine, this classic double-breasted trench is water-resistant and durable. Finished with traditional storm flaps, a removable waist belt, and signature sleeve buckles.",
    hostName: "Elena",
    hostStatus: "Tailoring Specialist",
    price: 320,
    rating: 4.96,
    reviewsCount: 64,
    cleaningFee: 10,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop"
    ],
    amenities: ["Water-resistant Gabardine", "Removable buckle belt", "Traditional storm flaps", "Solid horn buttons", "Deep welt pockets", "Premium viscose yoke lining"]
  },
  {
    id: 3,
    title: "Ribbed Wool Knit Vest",
    location: "Core Essentials",
    category: "knitwear",
    description: "Woven from 100% fine merino wool, this sleeveless knit vest features a relaxed V-neck outline and side-split hemlines. A versatile layering piece designed to wear solo or over crisp poplin shirts.",
    hostName: "Lukas",
    hostStatus: "Knitwear Director",
    price: 110,
    rating: 4.78,
    reviewsCount: 95,
    cleaningFee: 10,
    images: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop"
    ],
    amenities: ["100% Merino Wool", "Ribbed V-neck border", "Relaxed silhouette lines", "Side slit hem details", "Chunky 7-gauge knit", "Hand wash cold"]
  },
  {
    id: 4,
    title: "Minimalist Silk Dress",
    location: "Limited Edition",
    category: "dresses",
    description: "Crafted from rich 19-momme Mulberry silk, this slip dress is cut on the bias to hug body contours with fluid grace. Completed with delicate adjustable spaghetti straps, a soft V-neckline, and clean French seams.",
    hostName: "Sophia",
    hostStatus: "Creative Director",
    price: 280,
    rating: 4.92,
    reviewsCount: 114,
    cleaningFee: 10,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&auto=format&fit=crop"
    ],
    amenities: ["100% Mulberry Silk", "Fluid bias-cut drape", "French seam finishes", "Adjustable shoulder straps", "Low V-back line", "Mid-calf length"]
  },
  {
    id: 5,
    title: "Leather Sling Bag",
    location: "Core Essentials",
    category: "accessories",
    description: "Handcrafted from full-grain vegetable-tanned leather, this sling bag features solid brass buckles and an adjustable strap for styling across the torso. Lined in soft microfiber suede with a secure internal card pocket.",
    hostName: "Mateo",
    hostStatus: "Leather Craftsman",
    price: 195,
    rating: 4.85,
    reviewsCount: 76,
    cleaningFee: 10,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&auto=format&fit=crop"
    ],
    amenities: ["Vegetable-tanned leather", "Solid brass details", "Crossbody adjustable strap", "Microfiber suede lining", "Internal card pocket", "YKK metal zipper"]
  },
  {
    id: 6,
    title: "Tailored Pleated Trouser",
    location: "Summer '26 Collection",
    category: "new-in",
    description: "Blending structured formal draping with casual linen texture, these pleated pants offer a high-rise waistline, relaxed wide legs, and deep slanted side pockets. Ideal for effortless day-to-night transitions.",
    hostName: "Elena",
    hostStatus: "Tailoring Specialist",
    price: 165,
    rating: 4.89,
    reviewsCount: 120,
    cleaningFee: 10,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop"
    ],
    amenities: ["Viscose-linen weave", "High-rise pleated front", "Wide relaxed trousers leg", "Dual side slash pockets", "Belt loops", "Dry clean only"]
  }
];

// Active State Trackers
let activeCategory = "all";
let savedListings = JSON.parse(localStorage.getItem("savedListings")) || [];
let activeListingDetail = null;
let activeSize = "M"; // Default selection

// ==========================================
// RENDERING SYSTEM & CAROUSEL UTILITIES
// ==========================================

const gridContainer = document.getElementById("property-grid");

function renderPropertyCards(filteredCategory = "all") {
  gridContainer.innerHTML = "";
  
  const displayListings = filteredCategory === "all" 
    ? listings 
    : listings.filter(item => item.category === filteredCategory || (filteredCategory === "new-in" && item.category === "new-in"));

  if (displayListings.length === 0) {
    gridContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--color-muted);">No products available in this category yet.</div>`;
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
        <!-- Badge Tag -->
        ${property.id === 1 || property.id === 4 ? `<div class="guest-favorite-badge">Bestseller</div>` : ""}
        ${property.id === 2 ? `<div class="guest-favorite-badge">New Season</div>` : ""}
        
        <!-- Wishlist Heart Button -->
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
        <p class="property-price"><span>$${property.price}</span> USD</p>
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

  // Populate detail grid photos (up to 2)
  const detailImageGrid = document.getElementById("detail-image-grid");
  detailImageGrid.innerHTML = `
    <div class="detail-img-wrapper hero">
      <img src="${property.images[0]}" alt="${property.title}">
    </div>
    ${property.images[1] ? `
      <div class="detail-img-wrapper">
        <img src="${property.images[1]}" alt="${property.title}">
      </div>
      <div class="detail-img-wrapper">
        <img src="${property.images[0]}" alt="${property.title}" style="filter: brightness(0.8) contrast(1.15);">
      </div>
    ` : `
      <div class="detail-img-wrapper">
        <img src="${property.images[0]}" alt="${property.title}" style="filter: brightness(0.9);">
      </div>
      <div class="detail-img-wrapper">
        <img src="${property.images[0]}" alt="${property.title}" style="filter: grayscale(1) brightness(0.95);">
      </div>
    `}
  `;

  // Populate Left Column Text Data
  document.getElementById("detail-title").innerText = property.title;
  document.getElementById("detail-subtitle").innerText = `${property.location} · ${property.reviewsCount} reviews`;
  document.getElementById("host-avatar-initial").innerText = property.hostName.charAt(0);
  document.getElementById("host-title").innerText = `Curated by ${property.hostName}`;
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
    <div class="laurel-text">Top Rated Pick</div>
  `;

  // Render Amenities (Fabric details)
  const amenitiesGrid = document.getElementById("amenities-grid");
  amenitiesGrid.innerHTML = "";
  property.amenities.forEach(amenity => {
    const row = document.createElement("div");
    row.className = "amenity-row";
    row.innerHTML = `
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="16" cy="16" r="12"/></svg>
      <span>${amenity}</span>
    `;
    amenitiesGrid.appendChild(row);
  });

  // Populate Right Column Price
  document.getElementById("res-night-price").innerText = `$${property.price}`;
  
  // Reset active size to M
  activeSize = "M";
  const sizeButtons = document.querySelectorAll(".size-btn");
  sizeButtons.forEach(btn => {
    if (btn.dataset.size === "M") {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Reset quantity to 1
  document.getElementById("res-guests").value = "1";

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

// Sizing button event listeners
document.addEventListener("DOMContentLoaded", () => {
  const sizeGrid = document.getElementById("res-size-grid");
  if (sizeGrid) {
    sizeGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".size-btn");
      if (btn) {
        document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeSize = btn.dataset.size;
      }
    });
  }
});

// Calculate Reservation Costs
function calculateBookingFees() {
  if (!activeListingDetail) return;

  const qty = parseInt(document.getElementById("res-guests").value) || 1;
  const baseRate = activeListingDetail.price;
  const subtotal = baseRate * qty;
  
  // Shipping logic: free shipping over $150, else flat $10
  const shipping = subtotal >= 150 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  document.getElementById("calc-rent-label").innerText = `${qty} item${qty > 1 ? 's' : ''}`;
  document.getElementById("calc-rent-total").innerText = `$${subtotal}`;
  document.getElementById("calc-clean-total").innerText = shipping === 0 ? "Free" : `$${shipping}`;
  document.getElementById("calc-service-total").innerText = `$${tax.toFixed(2)}`;
  document.getElementById("calc-overall-total").innerText = `$${total.toFixed(2)}`;
}

// Attach quantity changes
document.getElementById("res-guests").addEventListener("change", calculateBookingFees);

function handleMockReservation() {
  if (!activeListingDetail) return;
  
  const qty = document.getElementById("res-guests").value;
  const total = document.getElementById("calc-overall-total").innerText;
  
  alert(`Item Added to Bag! \n\nProduct: ${activeListingDetail.title}\nSize: ${activeSize}\nQuantity: ${qty}\nTotal Cost: ${total}\n\nThank you for shopping with New-Name!`);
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
