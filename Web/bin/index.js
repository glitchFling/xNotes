const xnotes = {
  new(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  load(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
  },
  
  delete(key) {
    if (localStorage.getItem(key) === null) {
      throw new Error(`[xnotes] Delete failed: Key "${key}" does not exist.`);
    }
    localStorage.removeItem(key);
  },
  
  version() {
    return "1.0.0";
  }
};
