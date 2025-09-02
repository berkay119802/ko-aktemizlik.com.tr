document.addEventListener('DOMContentLoaded', function() {
    const loadingOverlay = document.getElementById('loading-overlay');
    const mainContent = document.getElementById('main-content');

    // Sayfa yüklendiğinde loading ekranını göster ve ana içeriği gizle
    if (loadingOverlay && mainContent) {
        loadingOverlay.style.display = 'flex';
        mainContent.style.display = 'none';

        // Belirlenen süre (örneğin 2 saniye) sonra loading ekranını kaldır ve ana içeriği göster
        setTimeout(() => {
            loadingOverlay.style.display = 'none'; // Loading ekranını gizle
            mainContent.style.display = 'block'; // Ana içeriği göster
        }, 2000); // 2 saniye bekleme süresi
    }

    // Navigasyon ve diğer işlevler...
    document.querySelectorAll('a').forEach(link => {
        if (link.hostname === window.location.hostname) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetUrl = this.href;
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.5s ease-out';
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 500);
            });
        }
    });

    // Galeri resimlerini büyütme işlevi
    const modal = document.getElementById('imageModal');
    if (modal) {
        const modalImg = document.getElementById('modalImage');
        const closeBtn = document.getElementById('modalClose');
        const galleryItems = document.querySelectorAll('.gallery-item img');

        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                modal.style.display = 'flex';
                modalImg.src = this.src;
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Hizmet Kartları için scroll animasyonu
    const serviceCards = document.querySelectorAll('.services-section .category-card');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const serviceCardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0) rotateX(0deg)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    serviceCards.forEach(card => {
        serviceCardObserver.observe(card);
    });
});