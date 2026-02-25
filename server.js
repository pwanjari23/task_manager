const sequelize = require("./src/config/db");
const app = require("./app");
require("./src/models/User");
require("./src/models/Task");

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");

    await sequelize.sync({ alter: true }); 

    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  } catch (err) {
    console.error("Unable to connect to database:", err);
    process.exit(1);
  }
};

startServer();