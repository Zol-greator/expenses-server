import cors from "cors";
import express from "express";
import fs from "fs";

const app = express();

app.use(cors());
app.use(express.json());

const getExpensesFromJson = () => {
  const rawExpensesData = fs.readFileSync("expenses.json", "utf-8");
  return JSON.parse(rawExpensesData);
};

app.get("/", (req, res) => {
  res.send("server is working");
});

app.get("/expenses", (req, res) => {
  const expenses = getExpensesFromJson();
  return res.status(200).json(expenses);
});

app.post("/expenses", (req, res) => {
  const expensesData = req.body;
  const expenses = getExpensesFromJson();

  const newExpense = {
    ...expensesData,
    id: expenses.length ? expenses[expenses.length - 1].id + 1 : 1,
  };

  expenses.push(newExpense);

  fs.writeFileSync("expenses.json", JSON.stringify(expenses, null, 2));

  return res.status(201).json(newExpense);
});

app.delete("/expenses/:id", (req, res) => {
  const id = Number(req.params.id);
  const expenses = getExpensesFromJson();

  const newExpenses = expenses.filter((expense) => expense.id !== id);

  fs.writeFileSync("expenses.json", JSON.stringify(newExpenses, null, 2));

  return res.status(200).json(newExpenses);
});

app.listen(4000, () => {
  console.log("http://localhost:4000");
});
