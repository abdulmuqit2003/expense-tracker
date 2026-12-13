const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");

// CREATE - Add expense
router.post("/", async (req, res) => {
    try {
        const { title, amount, category, date } = req.body;

        if (
            !title ||
            !title.trim() ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0 ||
            !["Food", "Travel", "Shopping", "Bills", "Other"].includes(category)
        ) {
            return res.status(400).json({
                message: "Please provide valid expense details"
            });
        }

        const expense = await Expense.create({
            title: title.trim(),
            amount: Number(amount),
            category,
            ...(date ? { date } : {})
        });

        res.status(201).json(expense);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ - Get all expenses
router.get("/", async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ createdAt: -1 });
        res.status(200).json(expenses);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE - Edit expense
router.put("/:id", async (req, res) => {
    try {
        const updatedExpense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json(updatedExpense);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Remove expense
router.delete("/:id", async (req, res) => {
    try {
        const deletedExpense = await Expense.findByIdAndDelete(
            req.params.id
        );

        if (!deletedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;