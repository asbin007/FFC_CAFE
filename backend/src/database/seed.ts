import { sequelize, connectDB } from "./connetion";
import Menu from "./model/Menu";

const items = [
  // ===== THENDUK =====
  { name: "Buff Thenduk", price: 170, category: "Thenduk" as const, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80", description: "Hand-pulled flat noodles in rich buff bone broth with fresh vegetables." },
  { name: "Chicken Thenduk", price: 190, category: "Thenduk" as const, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80", description: "Hearty pulled noodle soup with tender chicken pieces and herbs." },
  { name: "Egg Thenduk", price: 160, category: "Thenduk" as const, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80", description: "Classic hand-pulled noodle soup topped with a perfectly cooked egg." },
  { name: "Mix Thenduk", price: 220, category: "Thenduk" as const, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80", description: "The works — buff, chicken, egg, and veggies in one bowl." },
  { name: "Veg Thenduk", price: 140, category: "Thenduk" as const, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80", description: "Fresh seasonal vegetables in a light, flavorful broth with hand-pulled noodles." },

  // ===== THUKPA =====
  { name: "Buff Thukpa", price: 170, category: "Thukpa" as const, image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&auto=format&fit=crop&q=80", description: "Traditional Tibetan noodle soup with tender buff and warming spices." },
  { name: "Chicken Thukpa", price: 190, category: "Thukpa" as const, image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&auto=format&fit=crop&q=80", description: "Comforting chicken noodle soup with Himalayan herbs." },
  { name: "Egg Thukpa", price: 160, category: "Thukpa" as const, image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&auto=format&fit=crop&q=80", description: "Light noodle soup with egg, green onions, and a hint of ginger." },
  { name: "Mix Thukpa", price: 220, category: "Thukpa" as const, image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&auto=format&fit=crop&q=80", description: "Loaded thukpa with buff, chicken, egg, and fresh veggies." },
  { name: "Veg Thukpa", price: 140, category: "Thukpa" as const, image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&auto=format&fit=crop&q=80", description: "Garden-fresh vegetable noodle soup — light, healthy, satisfying." },

  // ===== SADEKO =====
  { name: "Peanut Sadeko", price: 120, category: "Sadeko" as const, image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=600&auto=format&fit=crop&q=80", description: "Crunchy roasted peanuts tossed with onion, chili, and lime." },
  { name: "Bhatmash Sadeko", price: 110, category: "Sadeko" as const, image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=600&auto=format&fit=crop&q=80", description: "Crispy fried soybeans mixed with spices, onion, and green chili." },
  { name: "Wai Wai Sadeko", price: 100, category: "Sadeko" as const, image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=600&auto=format&fit=crop&q=80", description: "Crunchy dry noodles tossed with lime, red onions, and hot chilies." },
  { name: "Aloo Sadeko", price: 120, category: "Sadeko" as const, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80", description: "Spiced boiled potatoes with mustard oil, timur, and fresh herbs." },
  { name: "Chicken Sadeko", price: 250, category: "Sadeko" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Tender chicken pieces marinated and tossed in Nepali spice mix." },
  { name: "Buff Sadeko", price: 220, category: "Sadeko" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Spicy buff strips with mustard oil, timur, and fresh onions." },

  // ===== WINGS =====
  { name: "Buff Style Sadeko", price: 200, category: "Wings" as const, image: "https://images.unsplash.com/photo-1608039829572-9b0088b12e5c?w=600&auto=format&fit=crop&q=80", description: "Crispy buff wings tossed in house-made sadeko spice blend." },
  { name: "Grilled Chicken", price: 460, category: "Wings" as const, image: "https://images.unsplash.com/photo-1598103442097-8b74f0407e9a?w=600&auto=format&fit=crop&q=80", description: "Whole grilled chicken marinated overnight in Nepali spices." },

  // ===== PIZZA =====
  { name: "Margherita Pizza", price: 300, category: "Pizza" as const, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop&q=80", description: "Classic pizza with tomato, onion, and bell pepper. Served in 8 inches." },
  { name: "Veggie Pizza", price: 350, category: "Pizza" as const, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&auto=format&fit=crop&q=80", description: "Loaded with mushroom, tomato, and fresh garden vegetables." },
  { name: "Chicken Pizza", price: 400, category: "Pizza" as const, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80", description: "Chicken, onion, and bell pepper on a crispy hand-tossed base." },
  { name: "Chicken Barbeque Pizza", price: 450, category: "Pizza" as const, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80", description: "Roasted chicken with onion, bell pepper, and smoky BBQ spice sauce." },
  { name: "Mixed Pizza", price: 480, category: "Pizza" as const, image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&auto=format&fit=crop&q=80", description: "Cheese, chicken, mushroom, tomato, onion, and bell pepper — everything." },

  // ===== SANDWICH =====
  { name: "Club Sandwich", price: 200, category: "Sandwich" as const, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80", description: "Triple-decker with chicken, egg, lettuce, and mayo." },
  { name: "Egg & Cheese Sandwich", price: 150, category: "Sandwich" as const, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&auto=format&fit=crop&q=80", description: "Simple, satisfying — scrambled egg with melted cheese on toast." },
  { name: "Pan Grilled Chicken & Cheese", price: 190, category: "Sandwich" as const, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80", description: "Pan-grilled chicken breast with melted cheese and herbs." },
  { name: "Grilled Cheese with Tomato", price: 150, category: "Sandwich" as const, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80", description: "Golden grilled cheese with fresh tomato slices." },
  { name: "Classic Chicken Sandwich", price: 195, category: "Sandwich" as const, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&auto=format&fit=crop&q=80", description: "Tender chicken with lettuce, tomato, and house sauce." },
  { name: "Ready to Eat Sandwich", price: 180, category: "Sandwich" as const, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&auto=format&fit=crop&q=80", description: "Quick grab-and-go sandwich with fresh fillings." },
  { name: "Classic Veg Sandwich", price: 150, category: "Sandwich" as const, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&auto=format&fit=crop&q=80", description: "Fresh vegetables, cheese, and chutney on toasted bread." },

  // ===== CHOPSUEY =====
  { name: "American Chopsuey", price: 300, category: "Chopsuey" as const, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80", description: "Crispy noodles topped with sweet and tangy vegetable gravy." },
  { name: "Chinese Chopsuey", price: 400, category: "Chopsuey" as const, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80", description: "Wok-fried noodles with chicken, vegetables, and soy-based sauce." },
  { name: "Veg Chopsuey", price: 400, category: "Chopsuey" as const, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80", description: "Crispy noodle nest with stir-fried seasonal vegetables." },

  // ===== CHILLY =====
  { name: "Chicken Chilly", price: 250, category: "Chilly" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Crispy fried chicken tossed in spicy chili sauce with peppers." },
  { name: "Buff Chilly", price: 200, category: "Chilly" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Tender buff strips wok-fried with green chilies and onions." },
  { name: "Chicken Sausage Chilly", price: 350, category: "Chilly" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Sliced chicken sausages stir-fried in hot chili garlic sauce." },
  { name: "Buff Sausage Chilly", price: 350, category: "Chilly" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Buff sausage rounds tossed with peppers and spicy sauce." },
  { name: "Chicken Fry Sausage Chilly", price: 400, category: "Chilly" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Deep-fried chicken sausage in fiery chili sauce." },
  { name: "Buff Fry Sausage Chilly", price: 450, category: "Chilly" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Crispy fried buff sausage in house special chili sauce." },
  { name: "Crispy Chilly", price: 300, category: "Chilly" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Extra crispy battered pieces in sweet and spicy glaze." },

  // ===== CHOILA =====
  { name: "Chicken Choila", price: 440, category: "Choila" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Grilled chicken marinated in mustard oil, timur, and Newari spices." },
  { name: "Buff Choila", price: 440, category: "Choila" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Smoky grilled buff with traditional Newari spice blend." },
  { name: "Mushroom Choila", price: 400, category: "Choila" as const, image: "https://images.unsplash.com/photo-1606491956689-2ea866880049?w=600&auto=format&fit=crop&q=80", description: "Grilled mushrooms tossed in mustard oil and Newari masala." },

  // ===== SEKUWA =====
  { name: "Buff Sekuwa", price: 300, category: "Sekuwa" as const, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80", description: "Charcoal-grilled marinated buff skewers — smoky and tender." },
  { name: "Chicken Sekuwa", price: 350, category: "Sekuwa" as const, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80", description: "Juicy chicken pieces grilled over charcoal with Nepali spices." },
  { name: "Pork Sekuwa", price: 350, category: "Sekuwa" as const, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80", description: "Tender pork skewers marinated and charcoal-grilled to perfection." },
];

const dropMenuAndDependents = async (): Promise<void> => {
  await sequelize.query(`DROP TABLE IF EXISTS "order_items" CASCADE;`);
  await sequelize.query(`DROP TABLE IF EXISTS "reviews" CASCADE;`);
  await sequelize.query(`DROP TABLE IF EXISTS "menus" CASCADE;`);
  await sequelize.query(`DROP TYPE IF EXISTS "enum_menus_category" CASCADE;`);
};

const seed = async (): Promise<void> => {
  try {
    await connectDB();

    console.log("🧹 Dropping menus + dependent tables for clean enum migration...");
    await dropMenuAndDependents();

    console.log("🛠  Re-syncing models...");
    await sequelize.sync({ force: false, alter: true });

    console.log(`🌱 Seeding ${items.length} menu items...`);
    await Menu.bulkCreate(items.map((i) => ({ ...i, available: true })));

    console.log("✅ Seed complete — FFC real menu loaded!");
  } catch (err) {
    console.error("❌ Seed failed:", err);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

seed();
