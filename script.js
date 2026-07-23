function updateDeviceClass() {
    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    const body = document.body;

    body.classList.toggle('device-mobile', isMobile);
    body.classList.toggle('device-notebook', !isMobile);
    body.dataset.device = isMobile ? 'mobile' : 'notebook';
}

window.addEventListener('DOMContentLoaded', updateDeviceClass);
window.addEventListener('resize', updateDeviceClass);
