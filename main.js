        // تفعيل قائمة الجوال
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        const pageIndicator = document.getElementById('pageIndicator');
        
        // فتح/إغلاق القائمة على الجوال
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // تغيير الأيقونة
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // تغيير الصفحة النشطة عند النقر على رابط
        const allLinks = document.querySelectorAll('.nav-links a');
        allLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                if (!this.classList.contains('login-btn')) {
                    e.preventDefault();
                    
                    // إزالة النشاط من جميع الروابط
                    allLinks.forEach(item => item.classList.remove('active'));
                    
                    // إضافة النشاط للرابط المختار
                    this.classList.add('active');
                    
                    // تحديث المؤشر
                    const pageName = this.textContent;
                    pageIndicator.innerHTML = `أنت الآن في: <strong>${pageName}</strong>`;
                    
                    // إغلاق قائمة الجوال إذا كانت مفتوحة
                    if (navLinks.classList.contains('active')) {
                        navLinks.classList.remove('active');
                        const icon = menuToggle.querySelector('i');
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
        
        // إغلاق القائمة عند النقر خارجها على الجوال
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && 
                !navLinks.contains(e.target) && 
                !menuToggle.contains(e.target) &&
                navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });