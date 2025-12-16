import { pool } from "../config/db.js";

export const listProducts = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM products");
    return res.json(rows);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch products", error: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    [];
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM products WHERE id = ?", [
      id,
    ]);
    if (!rows || rows.length === 0)
      return res.status(404).json({ message: "Product not found" });
    return res.json(rows[0]);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch product", error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, quantity, category_id } = req.body;
    if (!name || price == null)
      return res
        .status(400)
        .json({ message: "Missing required fields: name, price" });
    const [result] = await pool.query(
      "INSERT INTO products (name, price, quantity, category_id) VALUES (?, ?, ?, ?)",
      [name, price, quantity, category_id]
    );
    return res
      .status(201)
      .json({ message: "Product created", id: result.insertId });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to create product", error: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, quantity, category_id } = req.body;
    const [result] = await pool.query(
      "UPDATE products SET name = COALESCE(?, name), price = COALESCE(?, price), quantity = COALESCE(?, quantity), category_id = COALESCE(?, category_id) WHERE id = ?",
      [name, price, quantity, category_id, id]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Product not found" });
    return res.json({ message: "Product updated" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to update product", error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM products WHERE id = ?", [
      id,
    ]);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Product not found" });
    return res.json({ message: "Product deleted" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to delete product", error: error.message });
  }
};
import express from "express";
