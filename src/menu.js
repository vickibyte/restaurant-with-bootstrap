const menuItems = [
  {
    id: 1,
    name: "Jollof Rice & Chicken",
    category: "Rice",
    price: 2500,
    img: "src/images/photo-1.jpg",
    description: "Classic Nigerian jollof rice served with grilled chicken."
  },
  {
    id: 2,
    name: "Efo Riro",
    category: "Soup",
    price: 2000,
    img: "src/images/efo-riro.jpg",
    description: "Rich spinach stew with assorted meat."
  },
  {
    id: 3,
    name: "Pounded Yam & Egusi Soup",
    category: "Soup",
    price: 3000,
    img: "src/images/pounded-yam-egusi.jpg",
    description: "Smooth pounded yam with melon seed soup."
  },
  {
    id: 4,
    name: "Beef Suya",
    category: "Meat",
    price: 2000,
    img: "src/images/side-view-shish-kebab-skewers-with-tomato-paper-ayran-white-plate.jpg",
    description: "Smooth pounded yam with melon seed soup."
  },
  {
    id: 5,
    name: "Stew with Assorted",
    category: "Stew",
    price: 8000,
    img: "src/images/top-view-vegetable-soup-with-meat-inside-plate-grey.jpg",
    description: "vegetable soup with meat"
  },
  {
    id: 6,
    name: "White Rice with Beans & Plantain",
    category: "Stew",
    price: 3500,
    img: "src/images/White-Rice-with-beans-and-plantain.jpg",
    description: "White Rice with Beans & Plantain"
  }
];

// Render menu
const menuGrid = document.getElementById('menuGrid');
menuItems.forEach(item => {
  menuGrid.innerHTML += `
    <div class="col-md-4 mb-4">
      <div class="card h-100">
        <img src="${item.img}" class="card-img-top" alt="${item.name}">
        <div class="card-body">
          <h5 class="card-title">${item.name}</h5>
          <p class="card-text fw-bold">₦${item.price.toLocaleString()}</p>
          <button class="btn btn-outline-primary" onclick="openModal(${item.id})">View Details</button>
        </div>
      </div>
    </div>
  `;
});

// Open modal
function openModal(id) {
  const item = menuItems.find(m => m.id === id);
  document.getElementById('modalName').innerText = item.name;
  document.getElementById('modalDescription').innerText = item.description;
  document.getElementById('modalPrice').innerText = item.price.toLocaleString();
  document.getElementById('modalImage').src = item.img;
  new bootstrap.Modal(document.getElementById('menuModal')).show();
}

// Search filter
document.getElementById('searchInput').addEventListener('input', function () {
  const searchTerm = this.value.toLowerCase();
  menuGrid.innerHTML = '';
  menuItems
    .filter(item => item.name.toLowerCase().includes(searchTerm))
    .forEach(item => {
      menuGrid.innerHTML += `
        <div class="col-md-4 mb-4">
          <div class="card h-100">
            <img src="${item.img}" class="card-img-top" alt="${item.name}">
            <div class="card-body">
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text fw-bold">₦${item.price.toLocaleString()}</p>
              <button class="btn btn-outline-primary" onclick="openModal(${item.id})">View Details</button>
            </div>
          </div>
        </div>
      `;
    });
});
