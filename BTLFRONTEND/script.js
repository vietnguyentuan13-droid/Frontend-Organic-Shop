/**
 * Hàm điều hướng trang nội bộ (SPA Routing)
 * @param {string} pageId - ID của thẻ div trang mục tiêu
 */
function navigateTo(pageId) {
    // 1. Ẩn toàn bộ các trang đang active
    const pages = document.querySelectorAll('.spa-page');
    pages.forEach(page => {
        page.classList.remove('active-page');
    });

    // 2. Hiển thị trang mục tiêu bằng cách thêm class active-page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active-page');
    }

    // 3. Cập nhật trạng thái active trên các link menu điều hướng
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // 4. Xử lý đổi màu Header nền tối cho các trang con để nhìn rõ menu chữ trắng
    const headerElement = document.getElementById('mainHeader');
    const darkPages = ['gioi-thieu', 'tin-tuc', 'lien-he', 'gio-hang'];
    
    if (darkPages.includes(pageId)) {
        headerElement.classList.add('dark-header');
    } else {
        headerElement.classList.remove('dark-header');
    }

    // 5. Cuộn màn hình mượt mà lên đầu trang khi chuyển tab
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Lắng nghe sự kiện cuộn trang để đổi màu header linh hoạt (Dành cho Trang Chủ)
window.addEventListener('scroll', function() {
    const headerElement = document.getElementById('mainHeader');
    // Kiểm tra xem hiện tại có đang ở Trang Chủ không
    const homePage = document.getElementById('trang-chu');
    
    if (homePage && homePage.classList.contains('active-page')) {
        if (window.scrollY > 50) {
            headerElement.classList.add('dark-header');
        } else {
            headerElement.classList.remove('dark-header');
        }
    }
});