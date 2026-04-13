<template>
    
<footer class="w-full bg-orange-900 text-amber-100 py-12 mt-16">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-xl font-bold mb-4 text-white">Artisan Collective</h3>
          <p class="text-amber-200">Handcrafted with love and attention to detail. Each piece tells a story.</p>
        </div>
        <div>
          <h4 class="font-semibold mb-4 text-white">Quick Links</h4>
          <ul class="space-y-2">
            <li><router-link to="/" class="text-amber-200 hover:text-white transition-colors">Home</router-link></li>
            <li><router-link to="/products" class="text-amber-200 hover:text-white transition-colors">Shop</router-link></li>
            <li><router-link to="/about" class="text-amber-200 hover:text-white transition-colors">About Us</router-link></li>
            <li><router-link to="/contact" class="text-amber-200 hover:text-white transition-colors">Contact</router-link></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4 text-white">Categories</h4>
          <ul class="space-y-2">
            <li><router-link to="/accessories" class="text-amber-200 hover:text-white transition-colors">Accessories</router-link></li>
            <li><router-link to="/art" class="text-amber-200 hover:text-white transition-colors">Art & Craft</router-link></li>
            <li><router-link to="/baby" class="text-amber-200 hover:text-white transition-colors">Baby Products</router-link></li>
            <li><router-link to="/books" class="text-amber-200 hover:text-white transition-colors">Books</router-link></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4 text-white">Contact Us</h4>
          <address class="text-amber-200 not-italic">
            <p>123 Crafters Lane</p>
            <p>Ashgabat City</p>
            <p class="mt-2">Email: hello@HC_collective.com</p>
            <p>Phone: 01 02 03</p>
          </address>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-orange-800 text-center text-amber-300">
        <p>&copy; 2023 HC Collective. All rights reserved.</p>
      </div>
    </footer>
</template>