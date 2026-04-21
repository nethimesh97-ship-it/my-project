export default {
  config: {},
  register(app) {},
  bootstrap(app) {
    setTimeout(() => {
      const style = document.createElement('style');
      style.innerHTML = `
        a[href="https://market.strapi.io"] { display: none !important; }
        nav a[href*="releases"] { display: none !important; }
        nav a[href*="content-releases"] { display: none !important; }
      `;
      document.head.appendChild(style);
    }, 500);
  },
};