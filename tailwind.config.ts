import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        az: {
          dark:'#131921', nav:'#232F3E', light:'#37475A',
          yellow:'#FEBD69', orange:'#FF9900', hover:'#F3A847',
          link:'#007185', green:'#067D62', red:'#B12704',
          bg:'#EAEDED', panel:'#F3F3F3',
        }
      }
    }
  },
  plugins: [],
}
export default config
