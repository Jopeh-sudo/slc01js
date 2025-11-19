// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: '📖 Student led confrence #1 Joseph',
			// social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: '🏡 Home',
					autogenerate: { directory: 'home' },
				},
				{
					label: '🧠 Learning skills',
					autogenerate: { directory: 'skills' },
				},
				{
					label: '📚 Portfolio examples',
					autogenerate: { directory: 'examples' },
				},
			],
			customCss: [
				'./src/styles/main.css'
			],
		}),
	],
});
