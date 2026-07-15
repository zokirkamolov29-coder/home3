window.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    const intervalTime = 3000; // Время переключения в миллисекундах (3 секунды)

    // Функция, которая показывает слайд по переданному индексу
    function showSlide(index) {
        // 1. Убираем класс active у всех слайдов и точек
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // 2. Добавляем класс active нужному слайду и точке
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        // 3. Обновляем текущий индекс
        currentIndex = index;
    }

    // Функция автопереключения на следующий слайд
    function nextSlide() {
        let nextIndex = currentIndex + 1;
        
        // Если дошли до конца — возвращаемся к первому слайду (индекс 0)
        if (nextIndex >= slides.length) {
            nextIndex = 0;
        }
        
        showSlide(nextIndex);
    }

    // Запускаем автоматическое переключение каждые 3 секунды
    let slideInterval = setInterval(nextSlide, intervalTime);

    // Добавляем возможность переключать слайды вручную по клику на точки
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            
            // Сбрасываем таймер и запускаем его заново при ручном клике, 
            // чтобы слайды не переключались слишком быстро после нажатия
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, intervalTime);
        });
    });
});