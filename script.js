const projectsData = [
  {
    title: 'Store',
    description: 'It offers a full shopping experience with secure login, profile, product browsing, cart and checkout features. Designed to practice full-stack development with a clean, responsive UI.',
    technologies: ['Angular', 'Node.js/Express', 'MongoDB', 'REST APIs', 'TypeScript', 'TailwindCSS'],
    githubLink: 'https://github.com/Sara-Tarek-Ahmed/Store',
    imagesUrls: [
      'images/welcome page.png',
      'images/products.png',
      'images/cart.png',
      'images/log in err.png',
      'images/my orders.png',
      'images/checkout.png',
      'images/order-success.png',
      'images/products user.png',
      'images/register.png',
      'images/user profile .png',
      'images/view details.png',
      'images/welcome user.png'
    ]
  },
  {
    title: 'Fruit Shop',
    description: 'A responsive fruit shop landing page, featuring a modern layout, services section, fresh fruits showcase, testimonial area, and contact form with a clean and user-friendly design.',
    technologies: ['HTML5', 'CSS'],
    githubLink: 'https://github.com/Sara-Tarek-Ahmed/Fruit-Shop',
    imagesUrls: [
      'images/fruit-home.png',
      'images/fruit-service.png',
      'images/fruit-fresh.png',
      'images/fruti-tasty.png',
      'images/fruit-farmer.png',
      'images/fruit-contact us.png',
      'images/fruit-follow.png'

    ]
  },
  {
    title: 'Shopping-Cart',
    description: 'A dynamic e-commerce store . Products are fetched from the Fake Store API, with full shopping cart functionality including add/remove items, quantity control, total price calculation, and persistent cart data using Local Storage.',
    technologies: ['HTML5', 'CSS', 'Vanilla JavaScript'],
    githubLink: 'https://github.com/Sara-Tarek-Ahmed/Shopping-Cart-',
    imagesUrls: [
      'images/shopping-products.png',
      'images/shopping-added.png',
      'images/shopping-cart.png',
      'images/shopping-push.png'
    ]
  }
];

function createProjectCard(project, index) {
  const card = document.createElement('div');
  card.className = 'project-card';

  // ======== Carousel Structure (HTML) ========
  const carouselId = `carousel-${index}`;

  let carouselHTML = `
        <div class="project-carousel-container">
            <div class="carousel-images" id="${carouselId}">
                </div>
            <button class="carousel-btn prev-btn" data-target="${carouselId}">&#10094;</button>
            <button class="carousel-btn next-btn" data-target="${carouselId}">&#10095;</button>
            <div class="carousel-dots" id="${carouselId}-dots">
                </div>
        </div>
    `;
  card.innerHTML += carouselHTML;

  // ======== Project Content (HTML)  ========
  const content = document.createElement('div');
  content.className = 'project-content';

  content.innerHTML += `<h4>${project.title}</h4>`;
  content.innerHTML += `<p>${project.description}</p>`;

  content.innerHTML += `<h5>Technologies:</h5>`;
  const techList = document.createElement('ul');
  techList.className = 'tech-list';

  project.technologies.forEach(tech => {
    const listItem = document.createElement('li');
    listItem.textContent = tech;
    techList.appendChild(listItem);
  });
  content.appendChild(techList);

  content.innerHTML += `
        <a href="${project.githubLink}" target="_blank" class="github-button">
            <i class="fab fa-github"></i> View on GitHub
        </a>
    `;
  card.appendChild(content);

  setTimeout(() => {
    const carouselElement = document.getElementById(carouselId);
    const dotsContainer = document.getElementById(`${carouselId}-dots`);

    if (!carouselElement) return;

    project.imagesUrls.forEach((url, i) => {
      const img = document.createElement('img');
      img.src = url;
      img.alt = `${project.title} Screenshot ${i + 1}`;
      img.className = 'carousel-image';
      if (i === 0) {
        img.classList.add('active');
      }
      carouselElement.appendChild(img);

      const dot = document.createElement('span');
      dot.className = 'dot';
      if (i === 0) {
        dot.classList.add('active');
      }
      dot.addEventListener('click', () => showSlide(carouselId, i));
      dotsContainer.appendChild(dot);
    });
  }, 0);

  return card;
}

function loadProjects() {
  const container = document.getElementById('projects-container');

  if (container) {
    projectsData.forEach((project, index) => {
      const card = createProjectCard(project, index);
      container.appendChild(card);
    });

    document.querySelectorAll('.prev-btn').forEach(btn => {
      btn.addEventListener('click', () => changeSlide(btn.dataset.target, -1));
    });
    document.querySelectorAll('.next-btn').forEach(btn => {
      btn.addEventListener('click', () => changeSlide(btn.dataset.target, 1));
    });
  }
}

function getSlides(carouselId) {
  return document.querySelectorAll(`#${carouselId} .carousel-image`);
}

function showSlide(carouselId, slideIndex) {
  const slides = getSlides(carouselId);
  const dots = document.querySelectorAll(`#${carouselId}-dots .dot`);

  if (slides.length === 0) return 0;

  if (slideIndex >= slides.length) {
    slideIndex = 0;
  }
  if (slideIndex < 0) {
    slideIndex = slides.length - 1;
  }

  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[slideIndex].classList.add('active');
  dots[slideIndex].classList.add('active');

  return slideIndex;
}

function changeSlide(carouselId, n) {
  const slides = getSlides(carouselId);
  let currentSlideIndex = Array.from(slides).findIndex(s => s.classList.contains('active'));

  if (currentSlideIndex === -1) currentSlideIndex = 0;

  showSlide(carouselId, currentSlideIndex + n);
}

document.addEventListener('DOMContentLoaded', loadProjects);