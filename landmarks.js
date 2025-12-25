// Landmark Information Data
const landmarkInfo = {
    netherlands: {
        title: '🇳🇱 Netherlands',
        description: 'Amsterdam - The heart of European music culture. Our goal is to bring HRTMN\'s unique blend of Bachata, Merengue, and street vibes to the vibrant Dutch music scene.',
        status: 'Coming Soon - Stay tuned for our Amsterdam debut!'
    },
    dominican: {
        title: '🇩🇴 Dominican Republic',
        description: 'Santo Domingo - The birthplace of Bachata and Merengue. This is where it all began, and we\'re bringing it back home with a fresh, modern twist that honors our roots.',
        status: 'Target: 2025 - The ultimate homecoming!'
    },
    spain: {
        title: '🇪🇸 Spain',
        description: 'Barcelona & Madrid - Where Latin rhythms meet European energy. We\'re ready to set the Spanish streets on fire with our infectious beats and unstoppable energy.',
        status: 'In Planning - Get ready España!'
    },
    belgium: {
        title: '🇧🇪 Belgium',
        description: 'Brussels & Antwerp - Bringing the heat to the heart of Europe. HRTMN is coming to shake up the Belgian music scene with our signature sound.',
        status: 'Future Plans - Belgium, we\'re coming for you!'
    }
};

// Show Landmark Info Modal
function showLandmarkInfo(landmark) {
    const info = landmarkInfo[landmark];
    if (!info) return;

    const modal = document.getElementById('landmark-modal');
    const title = document.getElementById('modal-title');
    const description = document.getElementById('modal-description');
    const status = document.getElementById('modal-status');

    title.textContent = info.title;
    description.textContent = info.description;
    status.textContent = info.status;
    status.style.background = 'rgba(233, 30, 140, 0.1)';
    status.style.border = '1px solid rgba(233, 30, 140, 0.3)';
    status.style.color = '#E91E8C';

    modal.style.display = 'flex';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Landmark Modal
function closeLandmarkModal(event) {
    // If event is provided and it's not clicking the backdrop, don't close
    if (event && event.target.id !== 'landmark-modal') return;

    const modal = document.getElementById('landmark-modal');
    modal.style.display = 'none';
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLandmarkModal();
    }
});
