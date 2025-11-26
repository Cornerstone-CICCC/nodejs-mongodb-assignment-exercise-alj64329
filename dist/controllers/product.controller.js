"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prodcut_service_1 = __importDefault(require("../services/prodcut.service"));
//Get all users
const getAllProducts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const products = yield prodcut_service_1.default.getAll();
        if (!products) {
            res.status(500).json({ message: "Unable to fetch users!" });
            return;
        }
        res.status(200).json(products);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});
const getProductById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const prodcut = yield prodcut_service_1.default.getById(req.params.id);
        if (!prodcut) {
            res.status(404).json({ message: "User not found" });
            return;
        }
        res.status(200).json(prodcut);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
});
//add user
const addProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { productName, productPrice } = req.body;
    try {
        const newProduct = yield prodcut_service_1.default.add({
            productName,
            productPrice
        });
        if (!newProduct) {
            res.status(500).json({ message: "something went wrong" });
            return;
        }
        res.status(200).json(newProduct);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
});
const updateProductById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { productName, productPrice } = req.body;
    try {
        const updatedUser = yield prodcut_service_1.default.update(req.params.id, {
            productName,
            productPrice
        });
        if (!updatedUser) {
            res.status(404).json({ message: "User not found" });
            return;
        }
        res.status(200).json(updatedUser);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server erro" });
    }
});
const deleteProductById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const deletedProduct = yield prodcut_service_1.default.remove(req.params.id);
        if (!deletedProduct) {
            res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(deletedProduct);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
});
exports.default = {
    getAllProducts,
    addProduct,
    getProductById,
    updateProductById,
    deleteProductById
};
