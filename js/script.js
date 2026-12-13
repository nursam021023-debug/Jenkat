// ===============================
// script.js
// this file has the code for the website
// (data.js must load first)
// ===============================

// get the picture file from the number
function getImg(id) {
  if (id === "logo") {
    return "img/logo.png";
  }
  // example: 5 becomes img/05.jpg
  return "img/" + String(id).padStart(2, "0") + ".jpg";
}

// put the pictures that have data-img in the html
var dataImgs = document.querySelectorAll("[data-img]");
for (var i = 0; i < dataImgs.length; i++) {
  dataImgs[i].src = getImg(dataImgs[i].dataset.img);
}

// ---------- ICONS ----------
// svg paths of the icons
var ICONS = {
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2"/>',
  toilet: '<path d="M7 3h10v5a5 5 0 01-10 0V3zM9 14l-1 7h8l-1-7"/>',
  balcony: '<path d="M4 4h16v17H4zM4 9h16M4 14h16M9 9v12M15 9v12"/>',
  people: '<circle cx="12" cy="8" r="3"/><circle cx="5.5" cy="10" r="2.2"/><circle cx="18.5" cy="10" r="2.2"/><path d="M6.5 20v-2.5a5.5 5.5 0 0111 0V20zM1.5 18v-1a3.5 3.5 0 013-3.4M22.5 18v-1a3.5 3.5 0 00-3-3.4"/>',
  wave: '<path d="M2 8c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4-2 6 0M2 13c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4-2 6 0M2 18c2.5-2.5 4.5-2.5 7 0s4.5 2.5 7 0 4-2 6 0"/>',
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 00-3-3h-7v6"/><circle cx="7" cy="11.5" r="1.8"/>',
  game: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4M16 11h.01M18.5 14h.01"/>',
  fork: '<path d="M7 3v8M4.5 3v5a2.5 2.5 0 005 0V3M7 11v10M17 21V3c-2.5 1.5-3.5 5-3.5 8h3.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3M12 15v2"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>',
  mountain: '<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
  sparkle: '<path d="M10 4l1.8 5.2L17 11l-5.2 1.8L10 18l-1.8-5.2L3 11l5.2-1.8zM18 3l.8 2.2L21 6l-2.2.8L18 9l-.8-2.2L15 6l2.2-.8z"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10zM12 3v4M16 10l4-1M14.5 15l2.5 4M9.5 15L7 19M8 10L4 9"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  leaf: '<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  chat: '<path d="M12 3a9 9 0 00-6.5 15.2L4 21l3.2-1.4A9 9 0 1012 3zM8 13l3-3 2 2 3-3"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  shower: '<path d="M5 20a8 8 0 0114 0M12 4v4M4 20h16M8 13v.01M12 13v.01M16 13v.01M10 16v.01M14 16v.01"/>',
  fb: '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .5-1.8 1.9-1.8h1.7V2.6A20 20 0 0015 2.5c-2.6 0-4.3 1.6-4.3 4.4v2.6H8V13h2.7v8z"/>',
  chev: '<path d="M9 5l7 7-7 7"/>'
};

// makes the svg for one icon
function icon(n) {
  var svg = '<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  svg += ICONS[n];
  svg += '</svg>';
  return svg;
}

var iconEls = document.querySelectorAll("[data-icon]");
for (var i = 0; i < iconEls.length; i++) {
  iconEls[i].innerHTML = icon(iconEls[i].dataset.icon);
}

// ---------- AMENITY CARDS ----------
// used in the Amenities page and the About page
var amenBoxes = document.querySelectorAll('[data-render="amen"]');
for (var k = 0; k < amenBoxes.length; k++) {
  var html = "";

  // about page uses AMEN_ABOUT, the other one uses AMEN_PAGE
  var list;
  if (amenBoxes[k].dataset.set === "about") {
    list = AMEN_ABOUT;
  } else {
    list = AMEN_PAGE;
  }

  for (var i = 0; i < list.length; i++) {
    html += '<section class="amen-card">';
    html += '<h3><span class="amen-ic">' + icon(list[i].icon) + '</span>' + list[i].title + '</h3>';
    html += '<ul>';
    for (var j = 0; j < list[i].items.length; j++) {
      // change & to &amp; so it shows correctly
      html += '<li>' + list[i].items[j].replace(/&/g, "&amp;") + '</li>';
    }
    html += '</ul></section>';
  }
  amenBoxes[k].innerHTML = html;
}

// ---------- WHY CHOOSE US ----------
var whyBoxes = document.querySelectorAll('[data-render="why"]');
for (var k = 0; k < whyBoxes.length; k++) {
  // how many items to show
  var count = parseInt(whyBoxes[k].dataset.count, 10);
  var html = '<ul>';
  for (var i = 0; i < count; i++) {
    html += '<li>' + icon(WHY[i][0]) + '<b>' + WHY[i][1] + '</b><span>' + WHY[i][2] + '</span></li>';
  }
  html += '</ul>';
  whyBoxes[k].insertAdjacentHTML("beforeend", html);
}

// ---------- HERO SLIDESHOW ----------
var slideBox = document.getElementById("hero-slides");
var slides = [];
var current = 0;

// make an img for each hero photo
for (var i = 0; i < HERO_PHOTOS.length; i++) {
  var slide = document.createElement("img");
  slide.src = getImg(HERO_PHOTOS[i]);
  slide.alt = "";
  if (i === 0) {
    slide.fetchPriority = "high";
  } else {
    slide.loading = "lazy";
  }
  slideBox.appendChild(slide);
  slides.push(slide);
}
// show the first one
slides[0].classList.add("on");

function nextSlide() {
  slides[current].classList.remove("on");
  current = (current + 1) % slides.length;

  // remove first then add again so the zoom animation starts again
  slides[current].classList.remove("on");
  void slides[current].offsetWidth;
  slides[current].classList.add("on");
}

// no slideshow if the user wants less motion
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(nextSlide, 6500);
}

// ---------- LIGHTBOX (big photo viewer) ----------
var lightbox = document.getElementById("lb");
var lbImg = document.getElementById("lb-img");
var lbCap = document.getElementById("lb-cap");
var lbPrev = document.getElementById("lb-prev");
var lbNext = document.getElementById("lb-next");
var lbItems = [];   // photos in the lightbox right now
var lbIndex = 0;    // the photo that is showing

function showPhoto() {
  var item = lbItems[lbIndex];
  lbImg.src = getImg(item.img);
  lbImg.alt = item.alt || "";
  lbCap.innerHTML = "";

  if (item.title) {
    // rooms have a title and a description
    var strong = document.createElement("strong");
    strong.textContent = item.title;
    lbCap.appendChild(strong);
    lbCap.appendChild(document.createTextNode(item.text || ""));
  } else if (!item.nocap) {
    lbCap.textContent = item.alt || "";
  }

  // hide the caption if there is no text
  lbCap.hidden = !lbCap.textContent;

  // no arrows if there is only one photo
  var hasMany = lbItems.length > 1;
  lbPrev.hidden = !hasMany;
  lbNext.hidden = !hasMany;
}

function openLightbox(items, index) {
  lbItems = items;
  lbIndex = index;
  showPhoto();
  if (!lightbox.open) {
    lightbox.showModal();
  }
}

// direction is -1 for previous and 1 for next
function changePhoto(direction) {
  lbIndex = (lbIndex + direction + lbItems.length) % lbItems.length;
  showPhoto();
}

document.getElementById("lb-close").onclick = function () {
  lightbox.close();
};
lbPrev.onclick = function () {
  changePhoto(-1);
};
lbNext.onclick = function () {
  changePhoto(1);
};

// close when clicking outside the photo
lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) {
    lightbox.close();
  }
});

// left and right arrow keys
lightbox.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") {
    changePhoto(-1);
  }
  if (e.key === "ArrowRight") {
    changePhoto(1);
  }
});

// makes a photo button that opens the lightbox
function makePhotoButton(id, items, index, label) {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "View photo larger: " + (label || ALT[id]));

  var img = document.createElement("img");
  img.src = getImg(id);
  img.alt = ALT[id] || "";
  img.loading = "lazy";

  btn.appendChild(img);
  btn.onclick = function () {
    openLightbox(items, index);
  };
  return btn;
}

// ---------- BUILD THE PAGES ----------

// POOLS page (only the 4 photos, with their names under the photo)
var POOL_LABELS = ["Adult Pool", "Kiddie Pool", "Outdoor Showers", "Freshly Cleaned Pools"];
var poolItems = [];
for (var i = 0; i < POOLS.length; i++) {
  poolItems.push({ img: POOLS[i], alt: POOL_LABELS[i] });
}
for (var i = 0; i < POOLS.length; i++) {
  var poolBtn = makePhotoButton(POOLS[i], poolItems, i);
  document.getElementById("collage").appendChild(poolBtn);
}

// ROOMS page
var roomItems = [];
for (var i = 0; i < ROOMS.length; i++) {
  var r = ROOMS[i];
  roomItems.push({
    img: r.img,
    alt: r.title + ": " + ALT[r.img],
    title: r.title + " | " + r.meta,
    text: r.sub + ". " + r.text
  });
}

// makes one room card
function makeRoomCard(room, index) {
  var card = document.createElement("article");
  card.className = "card";

  // open the lightbox for this room
  var openRoom = function () {
    openLightbox(roomItems, index);
  };

  // the photo button
  var imgBtn = document.createElement("button");
  imgBtn.type = "button";
  imgBtn.className = "card-img";
  imgBtn.setAttribute("aria-label", "View " + room.title);

  var img = document.createElement("img");
  img.src = getImg(room.img);
  img.alt = ALT[room.img];
  img.loading = "lazy";
  imgBtn.appendChild(img);

  // room name on top of the photo
  var tag = document.createElement("span");
  tag.className = "room-tag";
  tag.textContent = room.title;
  imgBtn.appendChild(tag);

  // balcony label (only for rooms with balcony)
  if (room.balcony) {
    var bal = document.createElement("span");
    bal.className = "bal-tag";
    if (room.balcony === "pool") {
      bal.innerHTML = icon("balcony") + "<span>With Balcony<br>&amp; Pool View</span>";
    } else {
      bal.innerHTML = icon("balcony") + "<span>With<br>Balcony</span>";
    }
    imgBtn.appendChild(bal);
  }
  imgBtn.onclick = openRoom;

  // the text part of the card
  var body = document.createElement("div");
  body.className = "card-body";

  var meta = document.createElement("p");
  meta.className = "meta";
  var toiletIcon;
  if (room.priv) {
    toiletIcon = icon("toilet");
  } else {
    toiletIcon = icon("people");
  }
  meta.innerHTML = "<span>" + icon("people") + room.meta + "</span><span>" + toiletIcon + room.sub + "</span>";

  var text = document.createElement("p");
  text.textContent = room.text;

  var more = document.createElement("button");
  more.type = "button";
  more.className = "more";
  more.textContent = "View Room Details \u203A";
  more.onclick = openRoom;

  body.appendChild(meta);
  body.appendChild(text);
  body.appendChild(more);
  card.appendChild(imgBtn);
  card.appendChild(body);
  return card;
}

for (var i = 0; i < ROOMS.length; i++) {
  document.getElementById("rooms-grid").appendChild(makeRoomCard(ROOMS[i], i));
}

// bathroom photos (with a name under each photo)
var bathItems = [];
for (var i = 0; i < BATHS.length; i++) {
  bathItems.push({ img: BATHS[i], alt: BATH_LABELS[i] });
}
for (var i = 0; i < BATHS.length; i++) {
  var bathBtn = makePhotoButton(BATHS[i], bathItems, i, BATH_LABELS[i]);
  var bathFig = document.createElement("figure");
  var bathCap = document.createElement("figcaption");
  bathCap.textContent = BATH_LABELS[i];
  bathFig.appendChild(bathBtn);
  bathFig.appendChild(bathCap);
  document.getElementById("bath-strip").appendChild(bathFig);
}

// activities (the mosaic in the Amenities page)
var activityItems = [];
for (var i = 0; i < ACTIVITIES.length; i++) {
  activityItems.push({ img: ACTIVITIES[i].img, alt: ACTIVITIES[i].cap });
}
for (var i = 0; i < ACTIVITIES.length; i++) {
  var a = ACTIVITIES[i];
  var btn = makePhotoButton(a.img, activityItems, i, a.cap);
  btn.className = a.cls;

  var caption = document.createElement("span");
  caption.className = "cap";
  caption.textContent = a.cap;
  btn.appendChild(caption);

  document.getElementById("mosaic").appendChild(btn);
}

// gallery in the About page (no captions)
var galleryItems = [];
for (var i = 0; i < GALLERY.length; i++) {
  galleryItems.push({ img: GALLERY[i], alt: ALT[GALLERY[i]], nocap: true });
}
for (var i = 0; i < GALLERY.length; i++) {
  document.getElementById("gallery").appendChild(makePhotoButton(GALLERY[i], galleryItems, i));
}

// ---------- CHANGING PAGES (uses the # in the url) ----------
var PAGES = ["home", "pools", "rooms", "amenities", "about"];
var PAGE_TITLES = {
  home: "Jen-Kat Hot Spring Resort | Private hot spring resort in Pansol, Calamba, Laguna",
  pools: "Pools | Jen-Kat Hot Spring Resort",
  rooms: "Rooms | Jen-Kat Hot Spring Resort",
  amenities: "Amenities | Jen-Kat Hot Spring Resort",
  about: "About Us | Jen-Kat Hot Spring Resort"
};

var menu = document.getElementById("menu");
var burger = document.getElementById("burger");

function showPage() {
  // get the page name from the url, example: #/pools becomes pools
  var page = location.hash.replace(/^#\/?/, "") || "home";
  page = page.split("?")[0];

  // if the page doesn't exist go back to home
  if (PAGES.indexOf(page) === -1) {
    page = "home";
  }

  // show only the page we are in
  for (var i = 0; i < PAGES.length; i++) {
    document.getElementById("view-" + PAGES[i]).hidden = (PAGES[i] !== page);
  }

  // highlight the menu link of the page
  var links = document.querySelectorAll(".menu a[data-route]");
  for (var i = 0; i < links.length; i++) {
    if (links[i].dataset.route === page) {
      links[i].setAttribute("aria-current", "page");
    } else {
      links[i].removeAttribute("aria-current");
    }
  }

  document.title = PAGE_TITLES[page];

  // close the phone menu and scroll to top
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "auto" });
}

// phone menu button
burger.onclick = function () {
  var isOpen = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(isOpen));
};

window.addEventListener("hashchange", showPage);
showPage();
