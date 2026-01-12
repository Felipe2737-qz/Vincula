/**
 * Base Model
 * abstracts the localStorage 'Database' logic to mimic an ORM/SQL connection.
 */
export class BaseModel {
  constructor(collectionName) {
    this.collection = `db_${collectionName}`;
  }

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.collection)) || [];
    } catch {
      return [];
    }
  }

  saveAll(data) {
    localStorage.setItem(this.collection, JSON.stringify(data));
  }

  findOne(predicate) {
    const items = this.getAll();
    return items.find(predicate);
  }

  findById(id) {
    return this.findOne(item => item.id === id);
  }

  create(data) {
    const items = this.getAll();
    const newItem = { ...data, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() };
    items.push(newItem);
    this.saveAll(items);
    return newItem;
  }

  update(id, updates) {
    const items = this.getAll();
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;
    
    items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
    this.saveAll(items);
    return items[index];
  }
}