import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path' // ✅ 必须加


const pathResolve = (dir) => {
	return resolve(__dirname, '.', dir);
};

const alias = {
	'@': pathResolve('./src/'),
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: { alias }, // 路径别名配置
  server: {
    host:'0.0.0.0',
  }
})
