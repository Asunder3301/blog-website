export default class LocalStorage {
  static addToLocal(key, value) {
    if (!this.#storageAvailable("localStorage")) {
      return { errors: ["Storage not avaliable"] };
    }

    localStorage.setItem(key, value);
  }

  static getFromLocal(key) {
    if (!this.#storageAvailable("localStorage")) {
      return { errors: ["Storage not avaliable"] };
    }

    return localStorage.getItem(key);
  }

  static #storageAvailable(type) {
    let storage;

    try {
      storage = window[type];
      const x = "__storage_test__";

      // Test adding and removing from storage
      storage.setItem(x, x);
      storage.removeItem(x);

      // Return true if test successful
      return true;
    } catch (err) {
      return (
        err instanceof DOMException &&
        err.name === "QoutaExceededError" &&
        // Acknoledge QoutaExceededError only if storage is populated
        storage &&
        storage.length !== 0
      );
    }
  }
}
