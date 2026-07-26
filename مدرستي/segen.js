document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
    } else {
        body.classList.add('light-mode');
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });

    const signupForm = document.querySelector('.signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const studentPhone = document.getElementById('student-phone').value;
            const parentPhone = document.getElementById('parent-phone').value;

            // Check if all required fields are filled
            const requiredFields = document.querySelectorAll('[required]');
            let allFieldsFilled = true;
            requiredFields.forEach(field => {
                if (field.value.trim() === '') {
                    allFieldsFilled = false;
                }
            });

            if (!allFieldsFilled) {
                alert('الرجاء ملء جميع البيانات المطلوبة!');
                e.preventDefault();
                return;
            }

            // Check if passwords match
            if (password !== confirmPassword) {
                e.preventDefault();
                alert('كلمة المرور وتأكيد كلمة المرور غير متطابقتين!');
                return;
            }

            // Check if student and parent phone numbers are different
            if (studentPhone === parentPhone) {
                e.preventDefault();
                alert('لا يجوز أن يكون رقم هاتف الطالب هو نفس رقم هاتف ولي الأمر!');
                return;
            }

            // Check phone number length (12 digits)
            const phonePattern = /^\d{12}$/;
            if (!phonePattern.test(studentPhone) || !phonePattern.test(parentPhone)) {
                e.preventDefault();
                alert('يجب أن يكون رقم الهاتف مكوناً من 12 رقمًا فقط.');
                return;
            }
        });
    }

});