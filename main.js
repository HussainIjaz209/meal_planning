// RecipeFinder - Main JavaScript File
// Core functionality for recipe search, meal planning, and shopping lists

class RecipeFinder {
    constructor() {
        this.recipes = this.initializeRecipes();
        this.favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        this.mealPlan = JSON.parse(localStorage.getItem('mealPlan') || '{}');
        this.shoppingList = JSON.parse(localStorage.getItem('shoppingList') || '[]');
        this.searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
        
        this.init();
    }
    
    init() {
        this.initializeAnimations();
        this.initializeEventListeners();
        this.initializeCarousels();
        this.loadUserPreferences();
    }
    
    initializeRecipes() {
        return [
            {
                id: 1,
                title: "Mediterranean Quinoa Salad",
                image: "resources/healthy-salad.jpg",
                cuisine: "Mediterranean",
                cookTime: 25,
                difficulty: "Easy",
                rating: 4.8,
                calories: 320,
                dietary: ["vegetarian", "gluten-free", "healthy"],
                ingredients: ["quinoa", "cucumber", "tomatoes", "feta cheese", "olive oil", "lemon", "herbs"],
                instructions: [
                    "Cook quinoa according to package directions and let cool",
                    "Dice cucumber, tomatoes, and red onion",
                    "Combine vegetables with cooled quinoa",
                    "Add crumbled feta cheese and fresh herbs",
                    "Whisk olive oil and lemon juice, pour over salad",
                    "Toss gently and season with salt and pepper"
                ],
                nutrition: { protein: 12, carbs: 45, fat: 8, fiber: 6 }
            },
            {
                id: 2,
                title: "Asian Vegetable Stir-Fry",
                image: "resources/asian-cuisine.jpg",
                cuisine: "Asian",
                cookTime: 20,
                difficulty: "Easy",
                rating: 4.6,
                calories: 280,
                dietary: ["vegetarian", "vegan", "quick"],
                ingredients: ["broccoli", "bell peppers", "carrots", "snap peas", "soy sauce", "ginger", "garlic", "sesame oil"],
                instructions: [
                    "Heat oil in a large wok or skillet over high heat",
                    "Add garlic and ginger, stir-fry for 30 seconds",
                    "Add harder vegetables first (carrots, broccoli)",
                    "Stir-fry for 3-4 minutes until crisp-tender",
                    "Add remaining vegetables and sauce",
                    "Toss until everything is coated and heated through"
                ],
                nutrition: { protein: 8, carbs: 35, fat: 12, fiber: 8 }
            },
            {
                id: 3,
                title: "Gourmet Margherita Pizza",
                image: "resources/pizza-gourmet.jpg",
                cuisine: "Italian",
                cookTime: 35,
                difficulty: "Medium",
                rating: 4.9,
                calories: 450,
                dietary: ["vegetarian"],
                ingredients: ["pizza dough", "tomato sauce", "fresh mozzarella", "basil", "olive oil", "tomatoes"],
                instructions: [
                    "Preheat oven to its highest setting (500°F/260°C)",
                    "Roll out pizza dough on a floured surface",
                    "Transfer to pizza stone or baking sheet",
                    "Spread thin layer of tomato sauce",
                    "Add torn mozzarella and tomato slices",
                    "Bake for 10-12 minutes until crust is golden",
                    "Top with fresh basil and drizzle with olive oil"
                ],
                nutrition: { protein: 18, carbs: 65, fat: 14, fiber: 3 }
            },
            {
                id: 4,
                title: "Tonkotsu Ramen Bowl",
                image: "resources/ramen-bowl.jpg",
                cuisine: "Japanese",
                cookTime: 45,
                difficulty: "Hard",
                rating: 4.7,
                calories: 520,
                dietary: [],
                ingredients: ["ramen noodles", "pork broth", "chashu pork", "soft-boiled egg", "green onions", "nori", "bamboo shoots"],
                instructions: [
                    "Prepare pork broth by simmering bones for 6+ hours",
                    "Cook chashu pork until tender and slice",
                    "Soft-boil eggs for 6-7 minutes, peel and marinate",
                    "Cook ramen noodles according to package directions",
                    "Heat broth and season with soy sauce and miso",
                    "Assemble bowl with noodles, toppings, and hot broth"
                ],
                nutrition: { protein: 28, carbs: 58, fat: 18, fiber: 4 }
            },
            {
                id: 5,
                title: "Perfect Grilled Steak",
                image: "resources/grilled-steak.jpg",
                cuisine: "American",
                cookTime: 30,
                difficulty: "Medium",
                rating: 4.5,
                calories: 480,
                dietary: ["keto", "low-carb"],
                ingredients: ["ribeye steak", "salt", "pepper", "butter", "garlic", "fresh herbs", "vegetables"],
                instructions: [
                    "Remove steak from refrigerator 30 minutes before cooking",
                    "Season generously with salt and pepper",
                    "Heat grill to high heat",
                    "Grill steak for 4-5 minutes per side for medium-rare",
                    "Let rest for 5-10 minutes after cooking",
                    "Top with herb butter and serve with grilled vegetables"
                ],
                nutrition: { protein: 35, carbs: 8, fat: 32, fiber: 3 }
            },
            {
                id: 6,
                title: "Thai Green Curry",
                image: "resources/curry-dish.jpg",
                cuisine: "Thai",
                cookTime: 25,
                difficulty: "Easy",
                rating: 4.8,
                calories: 380,
                dietary: ["gluten-free"],
                ingredients: ["green curry paste", "coconut milk", "chicken", "eggplant", "bell peppers", "basil", "fish sauce"],
                instructions: [
                    "Heat oil in a wok over medium-high heat",
                    "Add curry paste and cook until fragrant",
                    "Pour in coconut milk and bring to a simmer",
                    "Add chicken and vegetables, cook until tender",
                    "Season with fish sauce and palm sugar",
                    "Garnish with fresh basil leaves and serve with rice"
                ],
                nutrition: { protein: 22, carbs: 28, fat: 20, fiber: 5 }
            },
            {
                id: 7,
                title: "Fresh Sushi Platter",
                image: "resources/sushi-japanese.jpg",
                cuisine: "Japanese",
                cookTime: 40,
                difficulty: "Hard",
                rating: 4.9,
                calories: 350,
                dietary: ["healthy"],
                ingredients: ["sushi rice", "nori", "fresh fish", "cucumber", "avocado", "wasabi", "soy sauce"],
                instructions: [
                    "Cook sushi rice and season with vinegar mixture",
                    "Prepare fish by slicing into thin pieces",
                    "Lay nori on bamboo mat, spread with rice",
                    "Add fish and vegetables in center",
                    "Roll tightly using bamboo mat",
                    "Slice with sharp knife and serve with wasabi and soy sauce"
                ],
                nutrition: { protein: 25, carbs: 42, fat: 8, fiber: 6 }
            },
            {
                id: 8,
                title: "Mexican Street Tacos",
                image: "resources/taco-mexican.jpg",
                cuisine: "Mexican",
                cookTime: 20,
                difficulty: "Easy",
                rating: 4.6,
                calories: 320,
                dietary: ["gluten-free"],
                ingredients: ["corn tortillas", "beef", "onion", "cilantro", "lime", "salsa", "avocado"],
                instructions: [
                    "Season and cook ground beef with spices",
                    "Warm corn tortillas on griddle",
                    "Dice onion and chop cilantro",
                    "Assemble tacos with meat, onion, and cilantro",
                    "Serve with lime wedges and salsa",
                    "Top with sliced avocado if desired"
                ],
                nutrition: { protein: 18, carbs: 35, fat: 12, fiber: 8 }
            },
            {
                id: 9,
                title: "Chocolate Lava Cake",
                image: "resources/cake-dessert.jpg",
                cuisine: "French",
                cookTime: 30,
                difficulty: "Medium",
                rating: 4.9,
                calories: 420,
                dietary: ["vegetarian"],
                ingredients: ["dark chocolate", "butter", "eggs", "sugar", "flour", "vanilla", "powdered sugar"],
                instructions: [
                    "Melt chocolate and butter together",
                    "Whisk eggs, sugar, and vanilla",
                    "Combine chocolate mixture with egg mixture",
                    "Fold in flour until just combined",
                    "Pour into buttered ramekins",
                    "Bake at 425°F for 12-14 minutes until edges are firm"
                ],
                nutrition: { protein: 8, carbs: 48, fat: 22, fiber: 3 }
            },
            {
                id: 10,
                title: "Classic Fish & Chips",
                image: "resources/fish-chips.jpg",
                cuisine: "British",
                cookTime: 35,
                difficulty: "Medium",
                rating: 4.4,
                calories: 580,
                dietary: [],
                ingredients: ["white fish", "potatoes", "flour", "beer", "oil", "salt", "malt vinegar"],
                instructions: [
                    "Cut potatoes into thick chips and soak",
                    "Heat oil to 350°F for chips",
                    "Make batter with flour, beer, and seasoning",
                    "Fry chips until golden, keep warm",
                    "Dip fish in batter and fry until crispy",
                    "Serve immediately with salt and vinegar"
                ],
                nutrition: { protein: 32, carbs: 65, fat: 18, fiber: 6 }
            }
        ];
    }
    
    initializeAnimations() {
        // Fade in animations for hero section
        anime({
            targets: '.fade-in-up',
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 1000,
            delay: anime.stagger(200),
            easing: 'easeOutQuart'
        });
        
        // Stagger animations for how it works section
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: '.stagger-item',
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 800,
                        delay: anime.stagger(300),
                        easing: 'easeOutQuart'
                    });
                    observer.unobserve(entry.target);
                }
            });
        });
        
        const staggerSection = document.querySelector('.stagger-item');
        if (staggerSection) {
            observer.observe(staggerSection.parentElement);
        }
    }
    
    initializeEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('hero-search');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }
        
        // Filter chips
        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.target.classList.toggle('active');
                this.updateFilterAnimation(e.target);
            });
        });
        
        // Recipe card interactions
        document.querySelectorAll('.recipe-card').forEach(card => {
            card.addEventListener('mouseenter', this.animateCardHover);
            card.addEventListener('mouseleave', this.resetCardAnimation);
        });
        
        // Navigation smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    initializeCarousels() {
        // Featured recipes carousel
        if (document.getElementById('featured-recipes')) {
            new Splide('#featured-recipes', {
                type: 'loop',
                perPage: 3,
                perMove: 1,
                gap: '2rem',
                autoplay: true,
                interval: 4000,
                pauseOnHover: true,
                breakpoints: {
                    768: {
                        perPage: 1,
                    },
                    1024: {
                        perPage: 2,
                    }
                }
            }).mount();
        }
    }
    
    performSearch() {
        const searchInput = document.getElementById('hero-search');
        const query = searchInput ? searchInput.value.trim() : '';
        
        if (!query) {
            this.showNotification('Please enter some ingredients to search', 'warning');
            return;
        }
        
        // Save search to history
        this.addToSearchHistory(query);
        
        // Get active filters
        const activeFilters = Array.from(document.querySelectorAll('.filter-chip.active'))
            .map(chip => chip.dataset.filter);
        
        // Perform search
        const results = this.searchRecipes(query, activeFilters);
        
        // Store results and redirect
        localStorage.setItem('searchResults', JSON.stringify(results));
        localStorage.setItem('searchQuery', query);
        localStorage.setItem('searchFilters', JSON.stringify(activeFilters));
        
        window.location.href = 'search-results.html';
    }
    
    searchRecipes(query, filters = []) {
        const searchTerms = query.toLowerCase().split(',').map(term => term.trim());
        
        return this.recipes.filter(recipe => {
            // Check if recipe matches search terms
            const matchesSearch = searchTerms.some(term => {
                return recipe.title.toLowerCase().includes(term) ||
                       recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(term)) ||
                       recipe.cuisine.toLowerCase().includes(term);
            });
            
            // Check if recipe matches filters
            const matchesFilters = filters.every(filter => {
                switch (filter) {
                    case 'vegetarian':
                        return recipe.dietary.includes('vegetarian') || recipe.dietary.includes('vegan');
                    case 'quick':
                        return recipe.cookTime <= 30;
                    case 'healthy':
                        return recipe.dietary.includes('healthy') || recipe.calories < 400;
                    case 'comfort':
                        return recipe.cuisine === 'American' || recipe.cuisine === 'Italian';
                    default:
                        return true;
                }
            });
            
            return matchesSearch && matchesFilters;
        });
    }
    
    addToSearchHistory(query) {
        if (!this.searchHistory.includes(query)) {
            this.searchHistory.unshift(query);
            if (this.searchHistory.length > 10) {
                this.searchHistory.pop();
            }
            localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory));
        }
    }
    
    toggleFavorite(recipeId) {
        const index = this.favorites.indexOf(recipeId);
        if (index > -1) {
            this.favorites.splice(index, 1);
        } else {
            this.favorites.push(recipeId);
        }
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
        this.updateFavoriteUI(recipeId);
    }
    
    updateFavoriteUI(recipeId) {
        const favoriteButtons = document.querySelectorAll(`[data-recipe-id="${recipeId}"]`);
        favoriteButtons.forEach(button => {
            const isFavorite = this.favorites.includes(recipeId);
            button.classList.toggle('text-red-500', isFavorite);
            button.classList.toggle('text-gray-400', !isFavorite);
        });
    }
    
    addToMealPlan(recipeId, day, meal) {
        if (!this.mealPlan[day]) {
            this.mealPlan[day] = {};
        }
        this.mealPlan[day][meal] = recipeId;
        localStorage.setItem('mealPlan', JSON.stringify(this.mealPlan));
        this.showNotification('Recipe added to meal plan!', 'success');
    }
    
    removeFromMealPlan(day, meal) {
        if (this.mealPlan[day] && this.mealPlan[day][meal]) {
            delete this.mealPlan[day][meal];
            localStorage.setItem('mealPlan', JSON.stringify(this.mealPlan));
        }
    }
    
    generateShoppingList() {
        const ingredients = new Map();
        
        Object.keys(this.mealPlan).forEach(day => {
            Object.keys(this.mealPlan[day]).forEach(meal => {
                const recipeId = this.mealPlan[day][meal];
                const recipe = this.recipes.find(r => r.id === recipeId);
                
                if (recipe) {
                    recipe.ingredients.forEach(ingredient => {
                        const count = ingredients.get(ingredient) || 0;
                        ingredients.set(ingredient, count + 1);
                    });
                }
            });
        });
        
        this.shoppingList = Array.from(ingredients.entries()).map(([ingredient, count]) => ({
            ingredient,
            count,
            purchased: false
        }));
        
        localStorage.setItem('shoppingList', JSON.stringify(this.shoppingList));
        return this.shoppingList;
    }
    
    animateCardHover(e) {
        anime({
            targets: e.currentTarget,
            scale: 1.05,
            rotateY: 5,
            duration: 300,
            easing: 'easeOutQuart'
        });
    }
    
    resetCardAnimation(e) {
        anime({
            targets: e.currentTarget,
            scale: 1,
            rotateY: 0,
            duration: 300,
            easing: 'easeOutQuart'
        });
    }
    
    updateFilterAnimation(chip) {
        anime({
            targets: chip,
            scale: [1, 1.1, 1],
            duration: 200,
            easing: 'easeOutQuart'
        });
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300`;
        
        // Set colors based on type
        switch (type) {
            case 'success':
                notification.className += ' bg-green-500 text-white';
                break;
            case 'warning':
                notification.className += ' bg-yellow-500 text-white';
                break;
            case 'error':
                notification.className += ' bg-red-500 text-white';
                break;
            default:
                notification.className += ' bg-blue-500 text-white';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    loadUserPreferences() {
        // Load user preferences from localStorage
        const preferences = JSON.parse(localStorage.getItem('userPreferences') || '{}');
        
        // Apply dietary preferences if they exist
        if (preferences.dietary) {
            document.querySelectorAll('.filter-chip').forEach(chip => {
                if (preferences.dietary.includes(chip.dataset.filter)) {
                    chip.classList.add('active');
                }
            });
        }
    }
    
    saveUserPreferences(preferences) {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
    }
    
    // Utility functions
    formatTime(minutes) {
        if (minutes < 60) {
            return `${minutes} min`;
        } else {
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;
            return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
        }
    }
    
    calculateTotalNutrition(recipeIds) {
        const totals = { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 };
        
        recipeIds.forEach(id => {
            const recipe = this.recipes.find(r => r.id === id);
            if (recipe && recipe.nutrition) {
                totals.calories += recipe.calories || 0;
                totals.protein += recipe.nutrition.protein || 0;
                totals.carbs += recipe.nutrition.carbs || 0;
                totals.fat += recipe.nutrition.fat || 0;
                totals.fiber += recipe.nutrition.fiber || 0;
            }
        });
        
        return totals;
    }
}

// Global functions for HTML onclick handlers
function performSearch() {
    if (window.recipeFinder) {
        window.recipeFinder.performSearch();
    }
}

function toggleFavorite(recipeId) {
    if (window.recipeFinder) {
        window.recipeFinder.toggleFavorite(recipeId);
    }
}

function addToMealPlan(recipeId, day, meal) {
    if (window.recipeFinder) {
        window.recipeFinder.addToMealPlan(recipeId, day, meal);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.recipeFinder = new RecipeFinder();
    
    // Add smooth scrolling to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading states for buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                this.classList.add('loading');
                setTimeout(() => {
                    this.classList.remove('loading');
                }, 1000);
            }
        });
    });
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RecipeFinder;
}