document.addEventListener('DOMContentLoaded', function() {

    // View More button functionality
    const viewMoreBtn = document.getElementById('view-more-btn');
    const allAnimations = document.querySelector('.all-animations');

    viewMoreBtn.addEventListener('click', function() {
        if (allAnimations.style.display === 'none') {
            allAnimations.style.display = 'block';
            viewMoreBtn.textContent = 'View Less';
        } else {
            allAnimations.style.display = 'none';
            viewMoreBtn.textContent = 'View More';
        }
    });

});