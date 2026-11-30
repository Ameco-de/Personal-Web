document.addEventListener("DOMContentLoaded", () => {
	fetch('./Elements/navbar.html')
		.then(response => {
			if (!response.ok) throw new Error('Navbar failed to load');
			return response.text();
		})
		.then(html => {
			const placeholder = document.getElementById('navbar');
			placeholder.innerHTML = html;
		})
		.catch(error => console.error('Error loading navbar:', error));
});

document.addEventListener("DOMContentLoaded", () => {
	fetch('./Elements/midbar.html')
		.then(response => {
			if (!response.ok) throw new Error('Navbar failed to load');
			return response.text();
		})
		.then(html => {
			const placeholder = document.getElementById('midbar');
			placeholder.innerHTML = html;

			const currentPath = window.location.pathname;

			placeholder.querySelectorAll('a').forEach(link => {
				const linkPath = new URL(link.href, window.location.origin).pathname;
				if (linkPath === currentPath) {
					link.closest('li')?.classList.add('active');
				}
			});
		})
		.catch(error => console.error('Error loading navbar:', error));
});

document.addEventListener("DOMContentLoaded", () => {
	fetch('./Elements/banner.html')
		.then(response => {
			if (!response.ok) throw new Error('Navbar failed to load');
			return response.text();
		})
		.then(html => {
			const placeholder = document.getElementById('banner');
			placeholder.innerHTML = html;
		})
		.catch(error => console.error('Error loading navbar:', error));
});

document.addEventListener("DOMContentLoaded", () => {
	fetch('./Elements/footer.html')
		.then(response => {
			if (!response.ok) throw new Error('footer failed to load');
			return response.text();
		})
		.then(html => {
			const placeholder = document.getElementById('footer');
			placeholder.innerHTML = html;
		})
		.catch(error => console.error('Error loading footer:', error));
});

