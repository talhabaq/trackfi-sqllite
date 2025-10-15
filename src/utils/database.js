import { open } from 'react-native-quick-sqlite';

/**
 * Opens (or creates) the SQLite database
 */
const getDB = () => {
  try {
    const db = open({ name: 'expenseApp.db' });
    return db;
  } catch (err) {
    console.error('❌ Error opening DB:', err);
    throw err;
  }
};

/**
 * Initialize DB and create required tables
 */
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
    console.log('✅ Expense table initialized successfully');
  } catch (error) {
    console.error('❌ initDB Error:', error);
  }
};
/**
 * Add Expense and return its insertId
 */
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
    const insertId =
      result?.insertId ??
      (result?.[0]?.insertId ?? result?.[0]?.rowsAffected
        ? result[0].lastInsertRowId
        : null);

    console.log('✅ Expense added successfully, ID:', insertId);
    return insertId;
  } catch (error) {
    console.error('❌ addExpense Error:', error);
    return null;
  }
};

/**
 * Get All Expenses
 */
export const getAllExpenses = async () => {
  const db = getDB();
  try {
    const query = `SELECT * FROM expenses ORDER BY id DESC;`;
    const result = db.execute(query);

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
    console.error('❌ getAllExpenses Error:', error);
    return [];
  }
};

/**
 * Get Expense By ID
 */
export const getExpenseById = async id => {
  const db = getDB();
  try {
    const query = `SELECT * FROM expenses WHERE id = ?;`;
    const result = db.execute(query, [id]);

    if (result?.rows?.length > 0) {
      const row = result.rows.item(0);
      return {
        ...row,
        subcategories: row.subcategories ? JSON.parse(row.subcategories) : [],
      };
    }

    return null;
  } catch (error) {
    console.error('❌ getExpenseById Error:', error);
    return null;
  }
};

/**
 * Update Expense
 */
export const updateExpense = async (id, data) => {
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
    console.log('✅ Expense updated successfully');
  } catch (error) {
    console.error('❌ updateExpense Error:', error);
  }
};

/**
 * Delete Expense
 */
export const deleteExpense = async id => {
  const db = getDB();
  try {
    db.execute(`DELETE FROM expenses WHERE id = ?;`, [id]);
    console.log('🗑️ Expense deleted successfully');
  } catch (error) {
    console.error('❌ deleteExpense Error:', error);
  }
};
