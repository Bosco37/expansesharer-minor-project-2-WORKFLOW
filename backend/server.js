import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();
const DATA_FILE = join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

// Initialize data file
async function initData() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ members: [], expenses: [] }));
  }
}
initData();

// Helper to read/write data
async function readData() {
  const data = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

// Calculate debts
function calculateDebts(members, expenses) {
  let balances = {};
  members.forEach(m => balances[m] = 0);

  // Calculate net balances
  expenses.forEach(exp => {
    const share = exp.amount / members.length;
    balances[exp.paidBy] += exp.amount;
    members.forEach(m => balances[m] -= share);
  });

  // Convert to pair-wise debts
  let debts = [];
  members.forEach(payer => {
    members.forEach(receiver => {
      if (payer !== receiver && balances[payer] < 0 && balances[receiver] > 0) {
        const amount = Math.min(-balances[payer], balances[receiver]);
        if (amount > 0.01) {
          debts.push({
            from: payer,
            to: receiver,
            amount: Math.round(amount * 100) / 100
          });
          balances[payer] += amount;
          balances[receiver] -= amount;
        }
      }
    });
  });

  return debts;
}

// API Routes

// Get all members
app.get('/members', async (req, res) => {
  const data = await readData();
  res.json(data.members);
});

// Add new member
app.post('/members', async (req, res) => {
  const { name } = req.body;
  if (!name?.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const data = await readData();
  if (data.members.includes(name)) {
    return res.status(400).json({ error: 'Member already exists' });
  }

  data.members.push(name);
  await writeData(data);
  res.json(data.members);
});

// Get all expenses
app.get('/expenses', async (req, res) => {
  const data = await readData();
  res.json(data.expenses);
});

// Add new expense
app.post('/expenses', async (req, res) => {
  const { paidBy, amount, description } = req.body;
  const data = await readData();

  if (!data.members.includes(paidBy)) {
    return res.status(400).json({ error: 'Invalid member' });
  }

  const expense = {
    id: Date.now(),
    paidBy,
    amount: parseFloat(amount),
    description: description || 'No description',
    date: new Date().toISOString()
  };

  data.expenses.push(expense);
  await writeData(data);
  res.json(expense);
});

// Get all debts
app.get('/debts', async (req, res) => {
  const data = await readData();
  const debts = calculateDebts(data.members, data.expenses);
  res.json(debts);
});

// Get transaction history
app.get('/transactions', async (req, res) => {
  const data = await readData();
  res.json(data.expenses);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});