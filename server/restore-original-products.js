require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Modern 3-Seater Sofa",
    description:
      "Comfortable modern three-seater sofa for your living room.",
    category: "Furniture",
    pricePerMonth: 899,
    securityDeposit: 2000,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
    stock: 10
  },
  {
    name: "Double Door Refrigerator",
    description:
      "Spacious double door refrigerator for everyday use.",
    category: "Appliances",
    pricePerMonth: 1199,
    securityDeposit: 3000,
    image:
      "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800",
    stock: 10
  },
  {
    name: "Automatic Washing Machine",
    description:
      "Automatic washing machine for convenient laundry.",
    category: "Appliances",
    pricePerMonth: 999,
    securityDeposit: 2500,
    image:
      "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800",
    stock: 10
  },
  {
    name: "King Size Bed",
    description:
      "Spacious king size bed for a comfortable bedroom.",
    category: "Furniture",
    pricePerMonth: 799,
    securityDeposit: 2000,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
    stock: 10
  },
  {
    name: "Smart LED Television",
    description:
      "Smart LED television for home entertainment.",
    category: "Appliances",
    pricePerMonth: 699,
    securityDeposit: 1500,
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800",
    stock: 10
  },
  {
    name: "Modern Dining Table",
    description:
      "Modern dining table for everyday family meals.",
    category: "Furniture",
    pricePerMonth: 599,
    securityDeposit: 1500,
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800",
    stock: 10
  }
];

async function restoreProducts() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from server/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    for (const item of products) {
      await Product.findOneAndUpdate(
        { name: item.name },
        {
          $set: {
            ...item,
            available: true
          }
        },
        {
          upsert: true,
          new: true,
          runValidators: true,
          setDefaultsOnInsert: true
        }
      );

      console.log(`Restored: ${item.name}`);
    }

    console.log("Six products restored successfully.");
    console.log("Existing orders were not changed.");
  } catch (error) {
    console.error("Restore failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

restoreProducts();