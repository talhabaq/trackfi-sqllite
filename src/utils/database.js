import { open } from 'react-native-quick-sqlite';

// Cached DB instance
let dbInstance = null;

// Get or open DB
const getDB = () => {
  try {
    if (!dbInstance) {
      dbInstance = open({ name: 'expenseApp.db' });
      console.log('📂 DB opened');
    }
    return dbInstance;
  } catch (err) {
    console.error('❌ DB open error:', err);
    throw err;
  }
};

// Init DB & tables
export const initDB = async () => {
  try {
    const db = getDB();
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        merchant TEXT,
        amount REAL,
        date TEXT,
        time TEXT,
        category TEXT,
        payment_method TEXT,
        description TEXT,
        location TEXT,
        subcategories TEXT,
        receipt_uri TEXT
      );
    `;
    db.execute(createTableQuery);
    console.log('✅ Table initialized');
  } catch (error) {
    console.error('❌ initDB error:', error);
  }
};

// Add expense
export const addExpense = async expense => {
  const db = getDB();
  try {
    const query = `
      INSERT INTO expenses 
      (title, merchant, amount, date, time, category, payment_method, description, location, subcategories, receipt_uri)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `;

    const values = [
      expense.title || '',
      expense.merchant || '',
      expense.amount || 0,
      expense.date || '',
      expense.time || '',
      expense.category || '',
      expense.payment_method || '',
      expense.description || '',
      expense.location || '',
      JSON.stringify(expense.subcategories || []),
      expense.receipt_uri || '',
    ];

    const result = db.execute(query, values);
    const insertId = result?.insertId || null;

    console.log('✅ Expense added:', insertId);
    return insertId;
  } catch (error) {
    console.error('❌ addExpense error:', error);
    return null;
  }
};

// Get all expenses
export const getAllExpenses = async () => {
  try {
    const db = getDB();
    const query = 'SELECT * FROM expenses ORDER BY id DESC;';
    const result = db.execute(query);

    const rows = [];
    for (let i = 0; i < result.rows.length; i++) {
      const item = result.rows.item(i);
      rows.push({
        ...item,
        subcategories: item.subcategories ? JSON.parse(item.subcategories) : [],
      });
    }
    return rows;
  } catch (err) {
    console.error('❌ getAllExpenses error:', err);
    return [];
  }
};

// Get expense by ID
export const getExpenseById = async id => {
  try {
    const db = getDB();
    const query = 'SELECT * FROM expenses WHERE id = ?;';
    const result = db.execute(query, [id]);

    if (result.rows && result.rows.length > 0) {
      const expense = result.rows.item(0);
      return {
        ...expense,
        subcategories: expense.subcategories
          ? JSON.parse(expense.subcategories)
          : [],
      };
    }
    return null;
  } catch (err) {
    console.error('❌ getExpenseById error:', err);
    return null;
  }
};

// Update expense
export const updateExpense = async (id, data = {}) => {
  if (!id) {
    console.error('❌ updateExpense error: Missing ID');
    return;
  }

  const db = getDB();
  try {
    const query = `
      UPDATE expenses SET
        title = ?, merchant = ?, amount = ?, date = ?, time = ?, 
        category = ?, payment_method = ?, description = ?, 
        location = ?, subcategories = ?, receipt_uri = ?
      WHERE id = ?;
    `;

    const values = [
      data.title || '',
      data.merchant || '',
      data.amount || 0,
      data.date || '',
      data.time || '',
      data.category || '',
      data.payment_method || '',
      data.description || '',
      data.location || '',
      JSON.stringify(data.subcategories || []),
      data.receipt_uri || '',
      id,
    ];

    db.execute(query, values);
    console.log('✅ Expense updated:', id);
  } catch (error) {
    console.error('❌ updateExpense error:', error);
  }
};

// Delete expense
export const deleteExpense = async id => {
  const db = getDB();
  try {
    db.execute(`DELETE FROM expenses WHERE id = ?;`, [id]);
    console.log('🗑️ Expense deleted');
  } catch (error) {
    console.error('❌ deleteExpense error:', error);
  }
};

// Filter expenses
export const getExpensesByFilter = async (filters = {}) => {
  const db = getDB();
  try {
    let query = `SELECT * FROM expenses WHERE 1=1`;
    const values = [];

    if (filters.category) {
      query += ` AND category = ?`;
      values.push(filters.category);
    }

    if (filters.date) {
      query += ` AND date = ?`;
      values.push(filters.date);
    }

    if (filters.merchant) {
      query += ` AND merchant = ?`;
      values.push(filters.merchant);
    }

    query += ` ORDER BY id DESC;`;

    const result = db.execute(query, values);
    const rows = [];

    if (result?.rows?.length) {
      for (let i = 0; i < result.rows.length; i++) {
        const row = result.rows.item(i);
        rows.push({
          ...row,
          subcategories: row.subcategories ? JSON.parse(row.subcategories) : [],
        });
      }
    }

    return rows;
  } catch (error) {
    console.error('❌ getExpensesByFilter error:', error);
    return [];
  }
};

// Drop table (dev only)
export const dropExpensesTable = async () => {
  const db = getDB();
  try {
    db.execute(`DROP TABLE IF EXISTS expenses;`);
    console.log('🧹 Table dropped');
  } catch (error) {
    console.error('❌ dropExpensesTable error:', error);
  }
};




