import { open } from 'react-native-quick-sqlite';

let dbInstance = null;

const getDB = () => {
  try {
    if (!dbInstance) {
      dbInstance = open({ name: 'expenseApp.db' });
      console.log(' DB opened');
    }
    return dbInstance;
  } catch (err) {
    console.error(' DB open error:', err);
    throw err;
  }
};

// Initialize Database & Tables

export const initDB = async () => {
  try {
    const db = getDB();

    //  Expense table
    db.execute(`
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
    `);

    //Users table
    db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
      );
    `);
    // Bank table
    db.execute(`
  CREATE TABLE IF NOT EXISTS banks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    username TEXT,
    password TEXT,
    auto_sync INTEGER DEFAULT 0
  );
`);

    console.log('Banks table ready');

    // Insert default banks only once
    const bankCheck = db.execute(`SELECT COUNT(*) AS total FROM banks;`);
    if (bankCheck.rows.item(0).total === 0) {
      const defaultBanks = [
        'Meezan Bank',
        'Faisal Bank',
        'HBL',
        'Bank Al Habib',
      ];
      defaultBanks.forEach(bank => {
        db.execute(`INSERT INTO banks (name) VALUES (?);`, [bank]);
      });
      console.log('Default banks added');
    }

    console.log('Tables initialized');
  } catch (error) {
    console.error('initDB error:', error);
  }
};

// Initialize DB when imported
initDB();

// Expense Operations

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
    console.log('Expense added:', result?.insertId);
    return result?.insertId || null;
  } catch (error) {
    console.error('addExpense error:', error);
    return null;
  }
};

export const getAllExpenses = async () => {
  try {
    const db = getDB();
    const result = db.execute('SELECT * FROM expenses ORDER BY id DESC;');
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
    console.error('getAllExpenses error:', err);
    return [];
  }
};

export const getExpenseById = async id => {
  try {
    const db = getDB();
    const result = db.execute('SELECT * FROM expenses WHERE id = ?;', [id]);
    if (result.rows.length > 0) {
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
    console.error(' getExpenseById error:', err);
    return null;
  }
};

export const updateExpense = async (id, data = {}) => {
  if (!id) return console.error('updateExpense error: Missing ID');
  const db = getDB();
  try {
    const query = `
      UPDATE expenses SET
        title=?, merchant=?, amount=?, date=?, time=?, 
        category=?, payment_method=?, description=?, 
        location=?, subcategories=?, receipt_uri=?
      WHERE id=?;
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
    console.log('Expense updated:', id);
  } catch (error) {
    console.error('updateExpense error:', error);
  }
};

export const deleteExpense = async id => {
  const db = getDB();
  try {
    db.execute('DELETE FROM expenses WHERE id = ?;', [id]);
    console.log('Expense deleted');
  } catch (error) {
    console.error(' deleteExpense error:', error);
  }
};

//  User Authentication

export const registerUser = async (email, password) => {
  const db = getDB();
  try {
    const check = db.execute('SELECT * FROM users WHERE email = ?;', [email]);
    if (check.rows.length > 0) {
      console.log(' Email already registered');
      return { success: false, message: 'Email already exists' };
    }

    db.execute('INSERT INTO users (email, password) VALUES (?, ?);', [
      email,
      password,
    ]);

    console.log(' User registered:', email);
    return { success: true };
  } catch (err) {
    console.error('registerUser error:', err);
    return { success: false, message: 'Registration failed' };
  }
};

export const loginUser = async (email, password) => {
  const db = getDB();
  try {
    const result = db.execute(
      'SELECT * FROM users WHERE email = ? AND password = ?;',
      [email, password],
    );

    if (result.rows.length > 0) {
      console.log(' Login successful');
      return { success: true, user: result.rows.item(0) };
    }

    console.log('Invalid credentials');
    return { success: false, message: 'Invalid email or password' };
  } catch (err) {
    console.error('loginUser error:', err);
    return { success: false, message: 'Login failed' };
  }
};

//  Session Management (Stay Logged In)

export const initSessionTable = async () => {
  try {
    const db = getDB();
    db.execute(`
      CREATE TABLE IF NOT EXISTS user_session (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT
      );
    `);
    console.log(' Session table ready');
  } catch (error) {
    console.error(' initSessionTable error:', error);
  }
};

export const saveSession = async email => {
  try {
    const db = getDB();
    db.execute('DELETE FROM user_session;');
    db.execute('INSERT INTO user_session (email) VALUES (?);', [email]);
    console.log(' Session saved for:', email);
  } catch (error) {
    console.error('saveSession error:', error);
  }
};

export const getSession = async () => {
  try {
    const db = getDB();
    const result = db.execute('SELECT email FROM user_session LIMIT 1;');
    if (result.rows.length > 0) {
      return result.rows.item(0).email;
    }
    return null;
  } catch (error) {
    console.error(' getSession error:', error);
    return null;
  }
};

export const clearSession = async () => {
  try {
    const db = getDB();
    db.execute('DELETE FROM user_session;');
    console.log(' User logged out');
  } catch (error) {
    console.error(' clearSession error:', error);
  }
};

//  Delete Account

export const deleteAccount = async email => {
  try {
    const db = getDB();
    db.execute('DELETE FROM users WHERE email = ?;', [email]);
    db.execute('DELETE FROM user_session;');
    console.log(' Account deleted and session cleared for:', email);
    return true;
  } catch (error) {
    console.error(' deleteAccount error:', error);
    return false;
  }
};

export const getTotalExpensesByDateRange = async (startDate, endDate) => {
  try {
    const db = getDB();
    const result = db.execute(
      `SELECT SUM(amount) as total FROM expenses WHERE date BETWEEN ? AND ?;`,
      [startDate, endDate],
    );

    if (result.rows.length > 0) {
      return result.rows.item(0).total || 0;
    }
    return 0;
  } catch (err) {
    console.error(' getTotalExpensesByDateRange error:', err);
    return 0;
  }
};

export const getAnalyticsData = async (filter = 'monthly') => {
  try {
    const db = getDB();

    // total income & expense
    const incomeRes = db.execute(
      `SELECT SUM(amount) AS total FROM expenses WHERE category = 'Income';`,
    );
    const expenseRes = db.execute(
      `SELECT SUM(amount) AS total FROM expenses WHERE category != 'Income';`,
    );

    const totalIncome = incomeRes.rows.item(0).total || 0;
    const totalExpense = expenseRes.rows.item(0).total || 0;

    // spending trend (group by month or date)
    let groupBy =
      filter === 'today'
        ? 'date'
        : filter === 'weekly'
        ? 'strftime("%W", date)'
        : 'strftime("%m", date)';
    const trendRes = db.execute(`
      SELECT ${groupBy} as label, 
             SUM(CASE WHEN category = 'Income' THEN amount ELSE 0 END) AS income,
             SUM(CASE WHEN category != 'Income' THEN amount ELSE 0 END) AS expenses
      FROM expenses
      GROUP BY label
      ORDER BY label ASC;
    `);

    const trends = [];
    for (let i = 0; i < trendRes.rows.length; i++) {
      const r = trendRes.rows.item(i);
      trends.push({
        label: r.label,
        income: r.income,
        expenses: r.expenses,
        savings: r.income - r.expenses,
      });
    }

    // category breakdown
    const catRes = db.execute(`
      SELECT category, SUM(amount) AS total 
      FROM expenses WHERE category != 'Income' GROUP BY category;
    `);
    const categories = [];
    for (let i = 0; i < catRes.rows.length; i++) {
      const r = catRes.rows.item(i);
      categories.push({
        label: r.category || 'Uncategorized',
        amount: r.total,
      });
    }

    // merchant breakdown
    const merchantRes = db.execute(`
      SELECT merchant, SUM(amount) AS total 
      FROM expenses WHERE merchant IS NOT NULL GROUP BY merchant;
    `);
    const merchants = [];
    for (let i = 0; i < merchantRes.rows.length; i++) {
      const r = merchantRes.rows.item(i);
      merchants.push({
        label: r.merchant || 'Unknown',
        amount: r.total,
      });
    }

    return { totalIncome, totalExpense, trends, categories, merchants };
  } catch (err) {
    console.error('getAnalyticsData error:', err);
    return null;
  }
};
export const getAllBanks = async () => {
  const db = getDB();
  const result = db.execute(`SELECT * FROM banks;`);
  const rows = [];
  for (let i = 0; i < result.rows.length; i++) {
    rows.push(result.rows.item(i));
  }
  return rows;
};

export const updateBankConnection = async (
  id,
  username,
  password,
  auto_sync,
) => {
  const db = getDB();
  db.execute(
    `UPDATE banks SET username=?, password=?, auto_sync=? WHERE id=?;`,
    [username, password, auto_sync ? 1 : 0, id],
  );
  console.log('Bank connected:', id);
};
