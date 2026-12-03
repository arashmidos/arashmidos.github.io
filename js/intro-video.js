// Replace the intro video cover with the YouTube player on click,
// so the page doesn't load YouTube until someone wants to watch.
document.querySelectorAll('.yt-lite').forEach(function (cover) {
	cover.addEventListener('click', function () {
		var iframe = document.createElement('iframe');
		iframe.src = 'https://www.youtube-nocookie.com/embed/' + cover.dataset.ytId + '?autoplay=1&rel=0&playsinline=1';
		iframe.title = 'Intro video';
		iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
		iframe.allowFullscreen = true;
		cover.replaceWith(iframe);
	});
});
