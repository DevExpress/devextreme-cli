import { ref } from 'vue';

<%=#isTypeScript%>type Theme = 'light' | 'dark';

<%=/isTypeScript%>class ThemeService {
  themes<%=#isTypeScript%>: Theme[]<%=/isTypeScript%> = ['light', 'dark']
  themeClassNamePrefix = 'dx-swatch-';
  currentTheme = ref<%=#isTypeScript%><Theme><%=/isTypeScript%>('light');
  isDark = ref(false);

  constructor() {
    if (!document.getElementById('app')<%=#isTypeScript%>!<%=/isTypeScript%>.className.includes(this.themeClassNamePrefix)) {
      this.currentTheme.value = this.themes[0];

      document.getElementById('app')<%=#isTypeScript%>!<%=/isTypeScript%>.classList.add(this.themeClassNamePrefix + this.currentTheme.value);
    }
  }

  switchAppTheme() {
    const prevTheme = this.currentTheme.value;
    const isCurrentThemeDark = prevTheme === 'dark';

    this.currentTheme.value =  this.themes[prevTheme === this.themes[0] ? 1 : 0];

    document.getElementById('app')<%=#isTypeScript%>!<%=/isTypeScript%>.classList.replace(
      this.themeClassNamePrefix + prevTheme,
      this.themeClassNamePrefix + this.currentTheme.value
    );

    const additionalClassNamePrefix = this.themeClassNamePrefix + 'additional';
    const additionalClassNamePostfix = isCurrentThemeDark ? '-' + prevTheme : '';
    const additionalClassName = `${additionalClassNamePrefix}${additionalClassNamePostfix}`

    document.getElementById('app')<%=#isTypeScript%>!<%=/isTypeScript%>
      .querySelector(`.${additionalClassName}`)?.classList
      .replace(additionalClassName, additionalClassNamePrefix + (isCurrentThemeDark ? '' : '-dark'));

    this.isDark.value = this.currentTheme.value === 'dark';
  }
}

export const themeService = new ThemeService();
