import { Sequelize } from "sequelize";
import config from "../config/config";

const sequelize = new Sequelize(config.dbUrl, {
  dialect: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  logging: false,
});

const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    // Load models so they register with sequelize
    require("./model/Menu");
    require("./model/Order");
    require("./model/OrderItem");
    require("./model/TableRequest");
    require("./model/Reservation");
    require("./model/Review");
    require("./model/Table");
    require("./model/associations");

    await sequelize.sync({ alter: true });
    console.log("✅ Models synced");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
};

export { sequelize, connectDB };
