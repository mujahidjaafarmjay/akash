class Header extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <header class="fixed w-full z-50 transition-all duration-300 glass-nav" id="main-nav">
            <div class="container mx-auto px-4 py-4 flex justify-between items-center">
                <a href="index.html" class="flex items-center space-x-2">
                    <img src="assets/images/akashlogo.png" alt="AKASH Logo" class="h-12 w-auto">
                    <span class="text-primary font-bold text-xl hidden lg:block uppercase tracking-wider">Akash Interior Designs</span>
                </a>

                <nav class="hidden md:flex space-x-8 text-primary font-medium">
                    <a href="index.html" class="hover:text-gold transition-colors">Home</a>
                    <a href="about.html" class="hover:text-gold transition-colors">About</a>
                    <a href="services.html" class="hover:text-gold transition-colors">Services</a>
                    <a href="portfolio.html" class="hover:text-gold transition-colors">Projects</a>
                    <a href="gallery.html" class="hover:text-gold transition-colors">Gallery</a>
                    <a href="blog.html" class="hover:text-gold transition-colors">Blog</a>
                    <a href="contact.html" class="hover:text-gold transition-colors">Contact</a>
                </nav>

                <div class="flex items-center space-x-4">
                    <a href="contact.html" class="btn-gold hidden lg:block text-sm py-2">Request a Quote</a>
                    <button id="mobile-menu-btn" class="md:hidden text-primary focus:outline-none">
                        <i class="fas fa-bars text-2xl"></i>
                    </button>
                    <button id="theme-toggle" class="text-primary hover:text-gold">
                        <i class="fas fa-moon dark:hidden"></i>
                        <i class="fas fa-sun hidden dark:block"></i>
                    </button>
                </div>
            </div>

            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden bg-white dark:bg-primary absolute top-full left-0 w-full shadow-xl">
                <nav class="flex flex-col p-4 space-y-4 text-primary dark:text-white font-medium">
                    <a href="index.html" class="hover:text-gold transition-colors">Home</a>
                    <a href="about.html" class="hover:text-gold transition-colors">About</a>
                    <a href="services.html" class="hover:text-gold transition-colors">Services</a>
                    <a href="portfolio.html" class="hover:text-gold transition-colors">Projects</a>
                    <a href="gallery.html" class="hover:text-gold transition-colors">Gallery</a>
                    <a href="blog.html" class="hover:text-gold transition-colors">Blog</a>
                    <a href="contact.html" class="hover:text-gold transition-colors">Contact</a>
                    <a href="contact.html" class="btn-gold text-center py-2">Request a Quote</a>
                </nav>
            </div>
        </header>
        `;

        const nav = document.getElementById('main-nav');
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('shadow-lg', 'py-2');
                nav.classList.remove('py-4');
            } else {
                nav.classList.remove('shadow-lg', 'py-2');
                nav.classList.add('py-4');
            }
        });

        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

class Footer extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer class="bg-primary text-white pt-20 pb-10">
            <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <div>
                    <img src="assets/images/akashlogo.png" alt="AKASH Logo" class="h-16 mb-6 brightness-0 invert">
                    <p class="text-gray-300 leading-relaxed mb-6">
                        Premium Interior Designs & Construction Solutions Across Nigeria. Building dreams into reality with excellence and innovation.
                    </p>
                    <div class="flex space-x-4">
                        <a href="#" class="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center hover:bg-gold transition-all duration-300">
                            <i class="fab fa-facebook-f text-sm"></i>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center hover:bg-gold transition-all duration-300">
                            <i class="fab fa-instagram text-sm"></i>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center hover:bg-gold transition-all duration-300">
                            <i class="fab fa-linkedin-in text-sm"></i>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center hover:bg-gold transition-all duration-300">
                            <i class="fab fa-twitter text-sm"></i>
                        </a>
                    </div>
                </div>

                <div>
                    <h3 class="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-gold">Quick Links</h3>
                    <ul class="space-y-4">
                        <li><a href="index.html" class="text-gray-300 hover:text-gold transition-colors">Home</a></li>
                        <li><a href="about.html" class="text-gray-300 hover:text-gold transition-colors">About Us</a></li>
                        <li><a href="portfolio.html" class="text-gray-300 hover:text-gold transition-colors">Projects</a></li>
                        <li><a href="gallery.html" class="text-gray-300 hover:text-gold transition-colors">Gallery</a></li>
                        <li><a href="blog.html" class="text-gray-300 hover:text-gold transition-colors">Blog</a></li>
                        <li><a href="contact.html#faq" class="text-gray-300 hover:text-gold transition-colors">FAQs</a></li>
                    </ul>
                </div>

                <div>
                    <h3 class="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-gold">Our Services</h3>
                    <ul class="space-y-4">
                        <li><a href="services.html" class="text-gray-300 hover:text-gold transition-colors">Interior Design</a></li>
                        <li><a href="services.html" class="text-gray-300 hover:text-gold transition-colors">Building Construction</a></li>
                        <li><a href="services.html" class="text-gray-300 hover:text-gold transition-colors">Architecture</a></li>
                        <li><a href="services.html" class="text-gray-300 hover:text-gold transition-colors">Renovation</a></li>
                        <li><a href="services.html" class="text-gray-300 hover:text-gold transition-colors">Furniture Design</a></li>
                        <li><a href="services.html" class="text-gray-300 hover:text-gold transition-colors">Consultancy</a></li>
                    </ul>
                </div>

                <div>
                    <h3 class="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-gold">Contact Info</h3>
                    <ul class="space-y-4">
                        <li class="flex items-start space-x-3 text-gray-300">
                            <i class="fas fa-map-marker-alt mt-1 text-gold"></i>
                            <span>Nigeria (HQ), Lagos/Abuja Office</span>
                        </li>
                        <li class="flex items-center space-x-3 text-gray-300">
                            <i class="fas fa-phone-alt text-gold"></i>
                            <span>+234 123 456 7890</span>
                        </li>
                        <li class="flex items-center space-x-3 text-gray-300">
                            <i class="fab fa-whatsapp text-gold"></i>
                            <span>+234 123 456 7890</span>
                        </li>
                        <li class="flex items-center space-x-3 text-gray-300">
                            <i class="fas fa-envelope text-gold"></i>
                            <span>info@akashdesigns.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div class="container mx-auto px-4 mt-20 pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
                <p>&copy; ${new Date().getFullYear()} AKASH INTERIOR DESIGNS HOMES CONSTRUCTION COMPANY LIMITED. All Rights Reserved.</p>
            </div>
        </footer>

        <div class="fixed bottom-8 right-8 z-40 flex flex-col space-y-4">
            <a href="https://wa.me/2341234567890" target="_blank" class="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <i class="fab fa-whatsapp text-3xl"></i>
            </a>
            <a href="tel:+2341234567890" class="w-14 h-14 bg-gold text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <i class="fas fa-phone text-2xl"></i>
            </a>
            <button id="back-to-top" class="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform hidden">
                <i class="fas fa-chevron-up text-2xl"></i>
            </button>
        </div>
        `;

        const btt = document.getElementById('back-to-top');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) btt.classList.remove('hidden');
            else btt.classList.add('hidden');
        });
        btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
}

customElements.define('main-header', Header);
customElements.define('main-footer', Footer);
