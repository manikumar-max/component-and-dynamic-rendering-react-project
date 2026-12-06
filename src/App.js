import React from 'react';
import './App.css';
import Navbar from './Navbar';
import Banner from './Banner';
import FoodSection, { FoodCards } from './FoodSection';
import Footer from './Footer';

const foodItems = [
    {
      id: 1,
      title: "Creamy Alfredo Pasta",
      price: "₹279",
      details: "Rich garlic parmesan sauce",
      rating: "4.7",
      time: "20-25 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Creamy Alfredo Pasta.avif"
    },
    {
      id: 2,
      title: "Spicy Mexican Tacos",
      price: "₹189",
      details: "Soft tortillas with pickled onions",
      rating: "4.5",
      time: "15-20 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Spicy Mexican Tacos.avif"
    },
    {
      id: 3,
      title: "Paneer Tikka Bowl",
      price: "₹259",
      details: "Smoky grilled cottage cheese gravy",
      rating: "4.8",
      time: "25-30 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Paneer Tikka Bowl.avif"
    },
    {
      id: 4,
      title: "Berry Smoothie Shake",
      price: "₹129",
      details: "Chilled mixed berries & cream",
      rating: "4.6",
      time: "10-15 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Berry Smoothie Shake.avif"
    },
    {
      id: 5,
      title: "Margherita Woodfire Pizza",
      price: "₹349",
      details: "Fresh basil, mozzarella & tomato",
      rating: "4.8",
      time: "25-30 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Margherita Woodfire Pizza.avif"
    },
    {
      id: 6,
      title: "Crispy Chicken Burger",
      price: "₹219",
      details: "Crunchy patty with spicy mayo",
      rating: "4.5",
      time: "15-20 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Crispy Chicken Burger.avif"
    },
    {
      id: 7,
      title: "Salmon Sushi Platter",
      price: "₹499",
      details: "Fresh nigiri and maki rolls",
      rating: "4.9",
      time: "30-35 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Salmon Sushi Platter.avif"
    },
    {
      id: 8,
      title: "Hyderabadi Veg Biryani",
      price: "₹249",
      details: "Fragrant basmati rice with spices",
      rating: "4.7",
      time: "25-30 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Hyderabadi Veg Biryani.webp"
    },
    {
      id: 9,
      title: "Classic Caesar Salad",
      price: "₹199",
      details: "Romaine lettuce, croutons & parmesan",
      rating: "4.4",
      time: "10-15 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Classic Caesar Salad.avif"
    },
    {
      id: 10,
      title: "Spicy Ramen Bowl",
      price: "₹329",
      details: "Rich broth with noodles & soft egg",
      rating: "4.8",
      time: "20-25 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Spicy Ramen Bowl.avif"
    },
    {
      id: 11,
      title: "Chocolate Lava Cake",
      price: "₹149",
      details: "Warm cake with molten choco center",
      rating: "4.9",
      time: "15-20 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Chocolate Lava Cake.avif"
    },
    {
      id: 12,
      title: "Iced Caramel Macchiato",
      price: "₹159",
      details: "Espresso, cold milk & caramel drizzle",
      rating: "4.6",
      time: "10-15 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Iced Caramel Macchiato.webp"
    },
    {
      id: 13,
      title: "Loaded Cheese Nachos",
      price: "₹179",
      details: "Tortilla chips, jalapeños & salsa",
      rating: "4.5",
      time: "15-20 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Loaded Cheese Nachos.avif"
    },
    {
      id: 14,
      title: "Butter Garlic Naan Combo",
      price: "₹229",
      details: "Soft flatbreads with dal makhani",
      rating: "4.7",
      time: "20-25 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Butter Garlic Naan Combo.avif"
    },
    {
      id: 15,
      title: "Grilled Club Sandwich",
      price: "₹169",
      details: "Triple-layered toasted veggie & cheese",
      rating: "4.4",
      time: "15-20 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Grilled Club Sandwich.avif"
    },
    {
      id: 16,
      title: "Mango Alphonso Cheesecake",
      price: "₹189",
      details: "Creamy cheesecake with mango glaze",
      rating: "4.8",
      time: "10-15 min",
      image: "https://manikumar-max.github.io/component-and-dynamic-rendering-react-project/assets/Mango Alphonso Cheesecake.avif"
    }
  ];
function App() {
  return (
    <div>
      <Navbar />
      <Banner />
      <FoodSection />
      <div className="items-row">
        {foodItems.map((cv)=>{
          return <FoodCards
                  title = {cv.title}
                  price = {cv.price}
                  details = {cv.details}
                  rating = {cv.rating}
                  time = {cv.time}
                  image = {cv.image}
          />
        })}
      </div>
      <Footer />
    </div>
  );
}

export default App;
