import './style.css'
import rocketLogo from '/rocket.png'
import { DiscordSDK } from '@discord/embedded-app-sdk';

const sdk = new DiscordSDK(import.meta.env.VITE_DISCORD_CLIENT_ID);

setupSdk().then(() => console.log('SDK initialized'));

async function setupSdk() {
	await sdk.ready();

	const { code } = await sdk.commands.authorize({
		client_id: import.meta.env.VITE_DISCORD_CLIENT_ID,
		response_type: 'code',
		state: '',
		prompt: 'none',
		scope: [ 'identify', 'guilds', 'applications.commands' ],
	});

	const response = await fetch('/api/token', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ code }),
	});
	const { access_token } = await response.json();

	const auth = await sdk.commands.authenticate({ access_token });

	if (auth == null) throw new Error('Authentication failed');
}

document.querySelector('#app').innerHTML = `
	<div>
		<img src="${rocketLogo}" class="logo" alt="Discord" />
		<h1>Hello, World!</h1>
	</div>
`;
