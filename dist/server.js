"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const console_1 = require("console");
const product_route_1 = __importDefault(require("./routes/product.route"));
dotenv_1.default.config();
// Create server
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
// Routes
app.use('/products', product_route_1.default);
app.get('/', (req, res) => {
    res.status(200).send("Server is running!");
});
// Fallback / 404
app.use((req, res, next) => {
    res.status(404).send("Invalid route!");
});
// Connect to MongoDB and Start Server
const PORT = process.env.PORT || 3000;
const CNN_STRING = process.env.DATABASE_URI;
if (!CNN_STRING) {
    throw console_1.error;
}
mongoose_1.default
    .connect(CNN_STRING, { dbName: 'store' })
    .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
})
    .catch((err) => console.error('Failed to connect to MongoDB', err));
