const mediaItems = {
    "Ecashpay": [
        { type: 'image', src: 'images/projects/ecashpay/ecashpay_showcase.webp' },
    ],
    "ParsRoyal": [
        { type: 'image', src: 'images/projects/parsroyal/pr_1.jpg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_2.jpeg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_3.jpeg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_4.jpeg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_5.jpeg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_6.jpeg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_7.jpeg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_8.jpeg' },
        { type: 'image', src: 'images/projects/parsroyal/pr_9.jpeg' },
    ],
    "MyClinic": [
        { type: 'image', src: 'images/projects/myclinic/mc_1.png' },
     ],
    "ClubsApp": [
        { type: 'video', src: 'files/ca_1_sign_up.mp4' },
        { type: 'video', src: 'files/ca_2_add_caard_conflict_view_offers.mp4' },
        { type: 'video', src: 'files/ca_3_no_club_offers.mp4' },
    ],
    "Vude": [
        { type: 'image', src: 'images/projects/tribes/vude/vude0.jpg' },
        { type: 'image', src: 'images/projects/tribes/vude/vude1.jpg' },
        { type: 'image', src: 'images/projects/tribes/vude/vude2.jpg' },
        { type: 'video', src: 'images/projects/tribes/vude/feed.mp4' },
        { type: 'video', src: 'images/projects/tribes/vude/storebidsent.mp4' },
    ],
    "Bravo": [
        { type: 'image', src: 'images/projects/bravo/bravo-all.jpg' },
        { type: 'image', src: 'images/projects/bravo/bravo0.webp' },
        { type: 'image', src: 'images/projects/bravo/bravo1.webp' },
        { type: 'image', src: 'images/projects/bravo/bravo2.webp' },
        { type: 'image', src: 'images/projects/bravo/bravo3.webp' },
        { type: 'image', src: 'images/projects/bravo/bravo4.webp' },
    ],
    "Bala": [
        { type: 'image', src: 'images/projects/balatarin/bala0.webp' },
        { type: 'image', src: 'images/projects/balatarin/bala1.webp' },
        { type: 'image', src: 'images/projects/balatarin/bala2.webp' },
        { type: 'image', src: 'images/projects/balatarin/bala3.webp' },
        { type: 'image', src: 'images/projects/balatarin/bala4.webp' },
    ],
};

let currentExperience = null;
let currentMediaIndex = 0;

function openModal(experience, index) {
    currentExperience = experience;
    currentMediaIndex = index;
    showMedia();
    document.getElementById("previewModal").style.display = "flex";
}

function showMedia() {
    if (!currentExperience) return;

    const media = mediaItems[currentExperience][currentMediaIndex];
    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = media.type === 'image'
        ? `<img src="${media.src}" alt="Preview" class="expanded-view">`
        : `<video controls autoplay class="expanded-view"><source src="${media.src}" type="video/mp4"></video>`;
}

function navigateMedia(direction) {
    if (!currentExperience) return;

    const mediaList = mediaItems[currentExperience];
    currentMediaIndex = (currentMediaIndex + direction + mediaList.length) % mediaList.length;
    showMedia();
}

function closeModal() {
    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = "";
    document.getElementById("previewModal").style.display = "none";
    currentExperience = null;
}
