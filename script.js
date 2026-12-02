const track = document.querySelector('#galleryTrack');
document.querySelector('#next').addEventListener('click', () => track.scrollBy({ left: track.clientWidth * 0.72, behavior: 'smooth' }));
document.querySelector('#prev').addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * 0.72, behavior: 'smooth' }));
