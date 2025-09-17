import LoginForm from "./LoginForm";

/**
 * An array of mobile phone objects, each containing details such as id, name, price, image path, and description.
 *
 * @remarks
 * This list can be used to display available mobile phones in a product catalog or e-commerce application.
 *
 * @example
 * mobiles[0].name // "iPhone 15 Pro"
 *
 * @property id - Unique identifier for the mobile phone.
 * @property name - Name of the mobile phone model.
 * @property price - Price of the mobile phone in USD.
 * @property image - Relative path to the mobile phone's image.
 * @property description - Brief description of the mobile phone's features.
 */
const mobiles = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    price: 1199,
    image: "/images/iphone15pro.jpg",
    description: "Apple iPhone 15 Pro with A17 chip and triple camera.",
  },
  {
    id: "2",
    name: "Samsung Galaxy S24",
    price: 999,
    image: "/images/galaxyS24.jpg",
    description: "Samsung Galaxy S24 with AMOLED display and quad camera.",
  },
  {
    id: "3",
    name: "OnePlus 12",
    price: 799,
    image: "/images/oneplus12.jpg",
    description: "OnePlus 12 with Snapdragon 8 Gen 2 and fast charging.",
  },
];

export default function HomePage() {
  return <LoginForm />;
}
