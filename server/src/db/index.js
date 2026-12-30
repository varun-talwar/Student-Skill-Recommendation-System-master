import fs from 'fs';
import path from 'path';
import { CONFIG } from '../config.js';

class Database {
  constructor() {
    this.filePath = CONFIG.DB_FILE;
    this.data = {
      users: [],
      student_profiles: [],
      skills: [],
      student_skills: [],
      assessments: [],
      recommendations: [],
      courses: [],
      projects: [],
      learning_progress: [],
      learning_logs: []
    };
    this.init();
  }

  init() {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        this.data = { ...this.data, ...JSON.parse(raw) };
      } else {
        this.save();
      }
    } catch (err) {
      console.error('Error initializing database:', err);
    }
  }

  save() {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving database:', err);
    }
  }

  // Find all items matching predicate
  find(table, predicate = () => true) {
    if (!this.data[table]) return [];
    return this.data[table].filter(predicate);
  }

  // Find single item
  findOne(table, predicate) {
    if (!this.data[table]) return null;
    return this.data[table].find(predicate) || null;
  }

  // Insert item
  insert(table, item) {
    if (!this.data[table]) {
      this.data[table] = [];
    }
    const record = {
      id: item.id || `${table.slice(0, 3)}_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      ...item,
      created_at: item.created_at || new Date().toISOString()
    };
    this.data[table].push(record);
    this.save();
    return record;
  }

  // Update item
  update(table, predicate, updates) {
    if (!this.data[table]) return null;
    const index = this.data[table].findIndex(predicate);
    if (index === -1) return null;
    this.data[table][index] = {
      ...this.data[table][index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    this.save();
    return this.data[table][index];
  }

  // Delete item
  delete(table, predicate) {
    if (!this.data[table]) return false;
    const initialLen = this.data[table].length;
    this.data[table] = this.data[table].filter((item) => !predicate(item));
    if (this.data[table].length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  // Delete many
  deleteMany(table, predicate) {
    if (!this.data[table]) return 0;
    const initialLen = this.data[table].length;
    this.data[table] = this.data[table].filter((item) => !predicate(item));
    const deletedCount = initialLen - this.data[table].length;
    if (deletedCount > 0) {
      this.save();
    }
    return deletedCount;
  }
}

export const db = new Database();
