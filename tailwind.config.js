module.exports = {
  content: [
    './views/**/*.ejs',
    './public/js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3d5af1',
        secondary: '#0a1f44',
        warning: '#ff7f50',
        success: '#00a86b'
      },
      fontFamily: {
        grotesk: ['\"Space Grotesk\"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
