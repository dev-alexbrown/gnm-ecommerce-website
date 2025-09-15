"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  ArrowRight,
  Truck,
  Headphones,
  Shield,
  Star,
} from "lucide-react";
import { Header } from "gnm/layouts/Header";
import { Footer } from "gnm/layouts/Footer";

interface HeroSectionProps {
  groceryBagImage?: string;
  websiteUrl?: string;
}


const HeroSection: React.FC<HeroSectionProps> = ({
  groceryBagImage = "/hero_section.png",
  websiteUrl = "www.gnm.ch",
}) => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-4 z-10 relative">
            {/* Grand Opening Badge */}
            <div className="inline-block">
              <span className="text-[#115530] py-2 text-[50px] font-bold tracking-wide">
                Grand Opening
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl text-[36px] text-[36px] font-bold text-gray-900 leading-tight">
                The Best Indian Grocery
              </h1>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
                Best of Geneva Grocery From Fresh Fruits And Vegetables To
                Pickles And Papads
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center bg-[#FCB44D] text-[#115530] font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Shop Now <ShoppingBag className="ml-2 h-5 w-5" />
              </Link>
            </div>

            {/* Website URL */}
            <div className="pt-8">
              <p className="text-sm text-gray-500 font-medium">{websiteUrl}</p>
            </div>
          </div>

          {/* Right Content - Grocery Bag Image */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main grocery bag image */}
              <div className="relative w-full h-96 lg:h-[500px]">
                <Image
                  src={groceryBagImage}
                  alt="Fresh Geneva Grocery Bag with Fruits and Vegetables"
                  fill
                  className="object-contain object-center"
                  priority
                />
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-10 right-10 w-20 h-20 bg-orange-200 rounded-full opacity-60 animate-bounce"></div>
            <div className="absolute bottom-20 left-10 w-16 h-16 bg-green-200 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute top-1/2 left-0 w-12 h-12 bg-red-200 rounded-full opacity-60 animate-ping"></div>

            {/* Background Pattern */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-full opacity-30"></div>
              <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-green-50 to-transparent rounded-full opacity-50"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-to-tr from-orange-50 to-transparent rounded-full opacity-50"></div>
      </div>

      {/* Optional: Floating vegetables/fruits elements */}
      <div className="hidden lg:block absolute top-20 right-1/4 animate-float">
        <div className="w-8 h-8 bg-red-400 rounded-full opacity-70"></div>
      </div>
      <div className="hidden lg:block absolute bottom-32 right-1/3 animate-float-delayed">
        <div className="w-6 h-6 bg-green-400 rounded-full opacity-70"></div>
      </div>
      <div className="hidden lg:block absolute top-1/3 right-10 animate-bounce">
        <div className="w-4 h-4 bg-orange-400 rounded-full opacity-70"></div>
      </div>
    </section>
  );
};

interface Product {
  id: number;
  name: string;
  brand?: string;
  price: string;
  image: string;
  isWishlisted?: boolean;
}

interface FeaturedProductsProps {
  products?: Product[];
}

const defaultProducts: Product[] = [
  {
    id: 1,
    name: "RED LABEL LOOSE TEA 450G",
    price: "CHF7.80",
    image: "/products/red-label-tea.png",
    isWishlisted: false,
  },
  {
    id: 2,
    name: "MDH PANI PURI MASALA 100G",
    price: "CHF2.90",
    image: "/products/mdh-pani-puri.png",
    isWishlisted: false,
  },
  {
    id: 3,
    name: "MDH KASHMIRI MIRCH 100G",
    price: "CHF2.90",
    image: "/products/mdh-kashmiri-mirch.png",
    isWishlisted: false,
  },
  {
    id: 4,
    name: "Gits Idly & Dosa Mix",
    price: "CHF7.80",
    image: "/products/gits-dosa-mix.png",
    isWishlisted: false,
  },
  {
    id: 5,
    name: "HR DAL TADKA 300G",
    price: "CHF3.90",
    image: "/products/hr-dal-tadka.png",
    isWishlisted: false,
  },
  {
    id: 6,
    name: "Tata Sampann Unpolished",
    price: "CHF4.80",
    image: "/products/tata-sampann.png",
    isWishlisted: false,
  },
];

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products = defaultProducts,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [currentItemsPerPage, setCurrentItemsPerPage] = useState(6);

  const itemsPerPage = {
    mobile: 1,
    tablet: 2,
    desktop: 6,
  };

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCurrentItemsPerPage(itemsPerPage.mobile);
      } else if (width < 1024) {
        setCurrentItemsPerPage(itemsPerPage.tablet);
      } else {
        setCurrentItemsPerPage(itemsPerPage.desktop);
      }
      // Reset index when screen size changes
      setCurrentIndex(0);
    };

    handleResize(); // Set initial value
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product: Product) => {
    console.log("Adding to cart:", product);
    // Add your cart logic here
  };

  const nextSlide = () => {
    if (currentIndex + currentItemsPerPage < products.length) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const getTransformValue = () => {
    return `translateX(-${currentIndex * (100 / currentItemsPerPage)}%)`;
  };

  const getItemWidth = () => {
    if (currentItemsPerPage === 1) return "w-full";
    if (currentItemsPerPage === 2) return "w-1/2";
    return "w-1/6";
  };

  return (
    <section className="py-6 sm:py-8 md:py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-black tracking-wide">
            FEATURED PRODUCTS
          </h2>
        </div>

        {/* Products Carousel */}
        <div className="relative">
          {/* Products Wrapper */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{
                transform: getTransformValue(),
              }}
            >
              {products.map((product) => (
                <div
                  key={product.id}
                  className={`${getItemWidth()} flex-shrink-0 px-1 sm:px-2 md:px-3`}
                >
                  <div className="relative bg-white border border-gray-200 rounded-md shadow-md hover:shadow-lg p-2 sm:p-3 md:p-4 flex flex-col text-center h-full">
                    
                    {/* Wishlist Icon */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1 bg-white rounded-full border border-gray-200 shadow-sm hover:shadow-md z-10"
                    >
                      <Heart
                        className={`h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 ${
                          wishlist.includes(product.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </button>

                    {/* Product Image */}
                    <div className="relative h-20 sm:h-24 md:h-32 lg:h-40 w-full mb-2 sm:mb-3 md:mb-4 flex items-center justify-center">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain p-1 sm:p-2"
                      />
                    </div>

                    {/* Product Info */}
                    <h3 className="font-bold text-xs sm:text-sm md:text-base uppercase text-black mb-1 sm:mb-2 min-h-[1.5rem] sm:min-h-[2rem] md:min-h-[2.5rem] flex items-center justify-center px-1">
                      {product.name}
                    </h3>

                    <span className="text-sm sm:text-base md:text-lg font-semibold text-black mb-2 sm:mb-3 md:mb-4">
                      {product.price}
                    </span>

                    {/* Add to Basket Button */}
                    <button
                      onClick={() => addToCart(product)}
                      className="mt-auto w-full border border-black text-black text-xs sm:text-sm md:text-base py-1.5 sm:py-2 md:py-2.5 rounded-md hover:bg-black hover:text-white transition-all duration-200"
                    >
                      Add to basket
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center mt-3 sm:mt-4 md:mt-6 space-x-2 sm:space-x-3">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="border border-gray-400 p-1.5 sm:p-2 md:p-2.5 rounded-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-black" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex + currentItemsPerPage >= products.length}
              className="border border-gray-400 p-1.5 sm:p-2 md:p-2.5 rounded-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-black" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface VegetablesBannerProps {
  basketImage?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

const VegetablesBanner: React.FC<VegetablesBannerProps> = ({
  basketImage = "/vegetables-basket.png",
  title = "SUPER SALE VEGETABLES",
  description = "Don't Miss Out On Our Super Sale! Fresh, High-Quality Vegetables At Unbeatable Prices. Stock Up While Supplies Last",
  buttonText = "Shop Now",
  buttonLink = "/vegetables",
}) => {
  return (
     <section className="py-4 md:py-8 lg:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-lg md:rounded-2xl shadow-lg">
          <div className="relative min-h-[250px] sm:min-h-[300px] md:min-h-[400px] flex flex-col md:flex-row">
            <div className="relative flex-1 bg-green-100 flex items-center justify-center order-1 md:order-1">
              <div className="absolute right-0 top-0 h-full w-16 md:w-32 z-20 hidden md:block">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                  <path d="M0,0 C40,25 40,75 0,100 L100,100 L100,0 Z" fill="rgb(15 118 110)" />
                </svg>
              </div>

              <div className="relative z-10 flex items-center justify-center py-4 md:py-0">
                <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 relative">
                  <Image
                    src={basketImage || "/placeholder.svg"}
                    alt="Fresh Vegetables Basket"
                    fill
                    className="object-contain drop-shadow-lg"
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 bg-teal-700 flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-12 text-white md:-ml-8 py-6 md:py-0 order-2 md:order-2">
              <h2 className="text-xl sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight mb-3 md:mb-6 text-center md:text-left">
                {title}
              </h2>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed opacity-95 max-w-lg mb-4 md:mb-8 text-center md:text-left mx-auto md:mx-0">
                {description}
              </p>

              <div className="pt-2 md:pt-4 flex justify-center md:justify-start">
                <Link
                  href={buttonLink}
                  className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-semibold px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group text-sm sm:text-base"
                >
                  <span className="mr-2">{buttonText}</span>
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface Product {
  id: number;
  name: string;
  brand?: string;
  weight?: string;
  price: string;
  image: string;
  isWishlisted?: boolean;
}

interface PopularProductsProps {
  products?: Product[];
  title?: string;
}

const defaultPopularProducts: Product[] = [
  {
    id: 1,
    name: "Haldiram's Masala Moong Dal 200g",
    price: "CHF7.80",
    image: "/products/haldiram-moong-dal.png",
    isWishlisted: true,
  },
  {
    id: 2,
    name: "Haldiram's Dakshin Madras Mixture 200g",
    price: "CHF7.80",
    image: "/products/haldiram-madras-mixture.png",
    isWishlisted: false,
  },
  {
    id: 3,
    name: "Haldiram's Ready To Eat - Panipuri, 360 g",
    price: "CHF7.80",
    image: "/products/haldiram-panipuri.png",
    isWishlisted: false,
  },
  {
    id: 4,
    name: "Haldiram's Ready To Eat - Dal Palak, 300 g",
    price: "CHF7.80",
    image: "/products/haldiram-dal-palak.png",
    isWishlisted: false,
  },
  {
    id: 5,
    name: "Potato Crackers - Bombay Sweets",
    price: "CHF7.80",
    image: "/products/potato-crackers.png",
    isWishlisted: false,
  },
  {
    id: 6,
    name: "Fried Vermicelli (Pheni) - Ahmed Foods",
    price: "CHF7.80",
    image: "/products/fried-vermicelli.png",
    isWishlisted: false,
  },
  {
    id: 7,
    name: "Nellara Idly & Dosa Batter 1kg",
    price: "CHF7.80",
    image: "/products/nellara-batter.png",
    isWishlisted: false,
  },
  {
    id: 8,
    name: "Bikano Laddu Delight, 250",
    price: "CHF7.80",
    image: "/products/bikano-laddu.png",
    isWishlisted: false,
  },
];

const PopularProducts: React.FC<PopularProductsProps> = ({
  products = defaultPopularProducts,
  title = "POPULAR PRODUCTS",
}) => {
  const [wishlist, setWishlist] = useState<number[]>(
    products.filter((p) => p.isWishlisted).map((p) => p.id)
  );

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product: Product) => {
    console.log("Adding to cart:", product);
    // Add your cart logic here
  };

  return (
    <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-black tracking-wide">
          POPULAR PRODUCTS
        </h2>
      </div>
  
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="relative bg-white border border-gray-200 rounded-md shadow-md hover:shadow-lg p-4 flex flex-col text-center h-full"
          >
            {/* Wishlist Icon */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-3 right-3 p-1 bg-white rounded-full border border-gray-200 shadow-sm hover:shadow-md"
            >
              <Heart
                className={`h-5 w-5 ${
                  wishlist.includes(product.id)
                    ? "fill-red-500 text-red-500"
                    : "text-gray-400"
                }`}
              />
            </button>
  
            {/* Product Image */}
            <div className="relative h-40 w-full mb-4 flex items-center justify-center">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-2"
              />
            </div>
  
            {/* Product Info */}
            <h3 className="font-bold text-xs uppercase text-black mb-2 min-h-[2.5rem] flex items-center justify-center">
              {product.name}
            </h3>
  
            <span className="text-sm font-semibold text-black mb-4">
              {product.price}
            </span>
  
            {/* Add to Basket Button */}
            <button
              onClick={() => addToCart(product)}
              className="mt-auto w-full border border-black text-black text-sm py-2 rounded-md hover:bg-black hover:text-white transition-all"
            >
              Add to basket
            </button>
          </div>
        ))}
      </div>
  
      {/* View More Button */}
      <div className="text-center mt-12">
        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg">
          View All Products
        </button>
      </div>
    </div>
  </section>
  
  
  );
};

interface Category {
  id: number;
  name: string;
  image: string;
  slug: string;
  productCount?: number;
}

interface ShopByCategoryProps {
  categories?: Category[];
  title?: string;
}

const defaultCategories: Category[] = [
  {
    id: 1,
    name: "Fresh Fruits and Vegetables",
    image: "/categories/fruits-vegetables.png",
    slug: "fruits-vegetables",
    productCount: 45,
  },
  {
    id: 2,
    name: "Lentils, Beans, Peas, Nuts, Soya",
    image: "/categories/lentils-beans.png",
    slug: "lentils-beans",
    productCount: 32,
  },
  {
    id: 3,
    name: "Spices, Blends, Seasonings",
    image: "/categories/spices-blends.png",
    slug: "spices-seasonings",
    productCount: 28,
  },
  {
    id: 4,
    name: "Soup & Salt and Cheese",
    image: "/categories/soup-salt-cheese.png",
    slug: "soup-salt-cheese",
    productCount: 18,
  },
  {
    id: 5,
    name: "Rice, Rice Flakes, Puffed Rice",
    image: "/categories/rice-varieties.png",
    slug: "rice-varieties",
    productCount: 24,
  },
  {
    id: 6,
    name: "Instant Mixes, Jelly, Puddings",
    image: "/categories/instant-mixes.png",
    slug: "instant-mixes",
    productCount: 15,
  },
  {
    id: 7,
    name: "Canned Food, Cooking Oils",
    image: "/categories/canned-oils.png",
    slug: "canned-oils",
    productCount: 22,
  },
  {
    id: 8,
    name: "Pastes, Chutneys, Sauces",
    image: "/categories/pastes-sauces.png",
    slug: "pastes-sauces",
    productCount: 19,
  },
  {
    id: 9,
    name: "Pickles Papads",
    image: "/categories/pickles-papads.png",
    slug: "pickles-papads",
    productCount: 16,
  },
  {
    id: 10,
    name: "Ready To Eat, Noodles, Oats",
    image: "/categories/ready-to-eat.png",
    slug: "ready-to-eat",
    productCount: 21,
  },
  {
    id: 11,
    name: "Tea, Coffee Instant Tea",
    image: "/categories/tea-coffee.png",
    slug: "tea-coffee",
    productCount: 14,
  },
  {
    id: 12,
    name: "Snacks, Biscuits, Rusks",
    image: "/categories/snacks-biscuits.png",
    slug: "snacks-biscuits",
    productCount: 35,
  },
  {
    id: 13,
    name: "Sweets, Desserts",
    image: "/categories/sweets-desserts.png",
    slug: "sweets-desserts",
    productCount: 12,
  },
  {
    id: 14,
    name: "Drinks, Juices Syrups",
    image: "/categories/drinks-juices.png",
    slug: "drinks-juices",
    productCount: 17,
  },
  {
    id: 15,
    name: "Vermicelli Instant Noodles",
    image: "/categories/vermicelli-noodles.png",
    slug: "vermicelli-noodles",
    productCount: 11,
  },
  {
    id: 16,
    name: "Frozen Food",
    image: "/categories/frozen-food.png",
    slug: "frozen-food",
    productCount: 26,
  },
];

const ShopByCategory: React.FC<ShopByCategoryProps> = ({
  categories = defaultCategories,
  title = "SHOP BY CATEGORY",
}) => {
  return (
    <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-black">
          SHOP BY CATEGORY
        </h2>
      </div>
  
      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="group block"
          >
            <div className="bg-white border border-gray-200 rounded-md shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
              
              {/* Category Image */}
              <div className="relative h-40 w-full flex items-center justify-center p-4">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-contain"
                />
              </div>
  
              {/* Space between image and name bar */}
              <div className="h-3 bg-white"></div>
  
              {/* Category Name Bar */}
              <div className="bg-[#115530] text-[#FCB44D] text-center py-2">
                <h3 className="font-semibold text-sm leading-tight">
                  {category.name}
                </h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
  
      {/* View All Categories Button */}
      {/* <div className="text-center mt-12">
        <Link
          href="/categories"
          className="inline-flex items-center bg-[#115530] hover:bg-[#0d4427] text-[#FCB44D] font-semibold px-8 py-3 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg"
        >
          <span className="mr-2">View All Categories</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div> */}
    </div>
  </section>

  );
};

const EcommerceBrandLayout = () => {
  const brands = [
    { alt: "YOKI", src: "/brands/yoki.png" },
    { alt: "WAI WAI", src: "/brands/wai_wai.png" },
    { alt: "delight", src: "/brands/delight.png" },
    { alt: "Predilecta", src: "/brands/predilecta.png" },
    { alt: "ORGANIC INDIA", src: "/brands/organic_india.png" },
    { alt: "MTR", src: "/brands/mtr.png" },
  ];

  const reviews = [
    {
      initial: "D",
      name: "Diwakar Dixit",
      date: "2024-04-27",
      rating: 5,
      text: "It is a great shop to find anything eatable or Geneva or Asian origin. Very nice atmosphere and service.",
    },
    {
      initial: "D",
      name: "David david",
      date: "2024-05-16",
      rating: 5,
      text: "C'est un grand magasin avec des dans un hangar. Il faut que je le visite toujours. Service et prix magnifique boutique.",
    },
    {
      initial: "C",
      name: "Chandani patel",
      date: "2024-06-27",
      rating: 5,
      text: "My favourite Geneva store in Geneva. The owner is super nice as well. Highly recommended.",
    },
  ];

  const features = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick and reliable delivery service",
    },
    {
      icon: Headphones,
      title: "Support @9AM to 9PM",
      description: "12 hours customer support",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "Safe and secure transactions",
    },
  ];

  return (
    <div className=" bg-gray-50">
      {/* Header Section */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-800">
            ONE STOP FOR ALL YOU FAVOURITE BRANDS!
          </h1>

          {/* Brand Logos */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mb-16">
            {brands.map((brand, index) => (
              <Image
                src={brand.src}
                alt={brand.alt}
                width={180}
                height={120}
                key={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-gray-100 py-12"> {/* Full-width grey background */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-12 gap-6 items-center">
            {/* Left Section */}
            <div className="col-span-12 md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
              <div className="text-xl font-bold text-gray-800">EXCELLENT</div>
              <div className="flex items-center mt-2">
                {[...Array(4)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <Star className="w-6 h-6 text-yellow-400" /> {/* half star placeholder */}
              </div>
              <p className="text-gray-600 text-sm mt-2">
                Based on <span className="font-semibold">42 reviews</span>
              </p>
              <div className="flex items-center mt-2">
                <Image
                  src="/google.png"
                  alt="google"
                  width={100}
                  height={42}
                />
              </div>
                
            </div>

            {/* Right Section (Reviews + Arrows) */}
            <div className="col-span-12 md:col-span-9 relative">
              {/* Left Arrow */}
              <button className="absolute -left-6 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white hover:bg-gray-200 shadow">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>

              {/* Review Cards */}
              <div className="grid md:grid-cols-3 gap-6">
                {reviews.map((review, index) => (
                  <div key={index} className="bg-gray-100 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      {/* Static grey avatar */}
                      <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white font-bold mr-3">
                        {review.initial}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 flex items-center">
                          {review.name}
                          <span className="ml-1 text-blue-500 text-xs">✔</span>
                        </div>
                        <div className="text-xs text-gray-500">{review.date}</div>
                      </div>
                      <span className="ml-auto text-gray-400">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M21.35 11.1h-9.64v2.91h5.64c-.24 1.44-1.69 4.23-5.64 4.23-3.39 0-6.16-2.8-6.16-6.24 0-3.44 2.77-6.24 6.16-6.24 1.93 0 3.22.82 3.96 1.52l2.71-2.63c-1.71-1.6-3.93-2.57-6.67-2.57-5.46 0-9.9 4.46-9.9 9.92 0 5.46 4.44 9.92 9.9 9.92 5.71 0 9.5-4.01 9.5-9.65 0-.65-.07-1.14-.16-1.57z" />
                        </svg>
                      </span>
                    </div>
                    <div className="flex mb-2">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {review.text}
                    </p>
                    <button className="text-gray-500 text-sm mt-2 hover:underline">
                      Read more
                    </button>
                  </div>
                ))}
              </div>

              {/* Right Arrow */}
              <button className="absolute -right-6 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white hover:bg-gray-200 shadow">
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-pink-100 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-md">
                  <feature.icon className="w-8 h-8 text-gray-700" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="overflow-y-auto">
      <Header />
      <HeroSection />

      <FeaturedProducts />

      <VegetablesBanner />

      <PopularProducts />

      <ShopByCategory />

      <EcommerceBrandLayout />

      <Footer />
    </div>
  );
}