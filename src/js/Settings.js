export default class Settings {
  constructor() {
    this.defaultSettings = new Map([
      ['theme', 'dark'],
      ['music', 'trance'],
      ['difficulty', 'easy']
    ]);
    
    this.userSettings = new Map();
  }
  
  setSetting(name, value) {
    if (this.defaultSettings.has(name)) {
      this.userSettings.set(name, value);
    }
  }
  
  get settings() {
    const result = new Map(this.defaultSettings);
    
    for (const [key, value] of this.userSettings) {
      result.set(key, value);
    }
    
    return result;
  }
}