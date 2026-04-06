import Settings from '../Settings';

describe('Settings', () => {
  let settings;
  
  beforeEach(() => {
    settings = new Settings();
  });
  
  describe('default settings', () => {
    test('should have correct default settings', () => {
      const defaultSettings = settings.settings;
      expect(defaultSettings.get('theme')).toBe('dark');
      expect(defaultSettings.get('music')).toBe('trance');
      expect(defaultSettings.get('difficulty')).toBe('easy');
    });
  });
  
  describe('setSetting', () => {
    test('should set user setting for valid key', () => {
      settings.setSetting('theme', 'light');
      expect(settings.settings.get('theme')).toBe('light');
    });
    
    test('should set multiple user settings', () => {
      settings.setSetting('theme', 'gray');
      settings.setSetting('music', 'rock');
      settings.setSetting('difficulty', 'hard');
      
      expect(settings.settings.get('theme')).toBe('gray');
      expect(settings.settings.get('music')).toBe('rock');
      expect(settings.settings.get('difficulty')).toBe('hard');
    });
    
    test('should ignore invalid setting name', () => {
      settings.setSetting('invalid', 'value');
      expect(settings.settings.get('invalid')).toBeUndefined();
      expect(settings.settings.get('theme')).toBe('dark');
    });
    
    test('should override default setting', () => {
      settings.setSetting('music', 'pop');
      expect(settings.settings.get('music')).toBe('pop');
    });
    
    test('should allow all valid values for theme', () => {
      settings.setSetting('theme', 'light');
      expect(settings.settings.get('theme')).toBe('light');
      
      settings.setSetting('theme', 'gray');
      expect(settings.settings.get('theme')).toBe('gray');
    });
    
    test('should allow all valid values for music', () => {
      settings.setSetting('music', 'pop');
      expect(settings.settings.get('music')).toBe('pop');
      
      settings.setSetting('music', 'rock');
      expect(settings.settings.get('music')).toBe('rock');
      
      settings.setSetting('music', 'chillout');
      expect(settings.settings.get('music')).toBe('chillout');
      
      settings.setSetting('music', 'off');
      expect(settings.settings.get('music')).toBe('off');
    });
    
    test('should allow all valid values for difficulty', () => {
      settings.setSetting('difficulty', 'normal');
      expect(settings.settings.get('difficulty')).toBe('normal');
      
      settings.setSetting('difficulty', 'hard');
      expect(settings.settings.get('difficulty')).toBe('hard');
      
      settings.setSetting('difficulty', 'nightmare');
      expect(settings.settings.get('difficulty')).toBe('nightmare');
    });
  });
  
  describe('settings getter', () => {
    test('should return new Map each time', () => {
      const settings1 = settings.settings;
      const settings2 = settings.settings;
      expect(settings1).not.toBe(settings2);
      expect(settings1.get('theme')).toBe(settings2.get('theme'));
    });
    
    test('should not modify original settings', () => {
      const settingsMap = settings.settings;
      settingsMap.set('theme', 'modified');
      expect(settings.settings.get('theme')).toBe('dark');
    });
    
    test('should combine default and user settings', () => {
      settings.setSetting('theme', 'light');
      settings.setSetting('music', 'rock');
      
      const combined = settings.settings;
      expect(combined.get('theme')).toBe('light');
      expect(combined.get('music')).toBe('rock');
      expect(combined.get('difficulty')).toBe('easy');
      expect(combined.size).toBe(3);
    });
  });
});