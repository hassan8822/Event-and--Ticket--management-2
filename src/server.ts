import app from "./app";
import { connectDB } from "./config/db";
import config from "./config/db/index2";


 
const main = async () => {
    try {
        await connectDB();

        app.listen(config.port, () => {
            console.log(`Server is running on port: ${config.port}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

main();