document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('application-form');
    const popup = document.getElementById('popup');
    const overlay = document.getElementById('overlay');
    const childDobField = document.getElementById('child-dob');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const childDob = new Date(childDobField.value);
        const today = new Date();
        const age = today.getFullYear() - childDob.getFullYear();
        const m = today.getMonth() - childDob.getMonth();

        if (age > 7 || (age === 7 && m > 0)) {
            childDobField.classList.add('invalid');
            return;
        }

        childDobField.classList.remove('invalid');

        const childSurname = document.getElementById('child-surname').value;
        const childName = document.getElementById('child-name').value;
        const childMiddleName = document.getElementById('child-middle-name').value;
        const parentSurname = document.getElementById('parent-surname').value;
        const parentName = document.getElementById('parent-name').value;
        const parentMiddleName = document.getElementById('parent-middle-name').value;

        popup.style.display = 'block';
        overlay.style.display = 'block';
    });

    function closePopup() {
        popup.style.display = 'none';
        overlay.style.display = 'none';

        window.location.href = 'index.html';
    }

    const okButton = document.querySelector('#popup button');
    okButton.addEventListener('click', closePopup);
});










const slides = document.querySelector('.slides');
        const slide = document.querySelectorAll('.slide');
        const prev = document.getElementById('prev');
        const next = document.getElementById('next');
        const indicatorsContainer = document.querySelector('.indicators');
        
        let index = 0;

        slide.forEach((_, i) => {
            const indicator = document.createElement('div');
            indicator.classList.add('indicator');
            if (i === 0) indicator.classList.add('active');
            indicatorsContainer.appendChild(indicator);
        });

        const indicators = document.querySelectorAll('.indicator');

        const updateIndicators = () => {
            indicators.forEach(ind => ind.classList.remove('active'));
            indicators[index].classList.add('active');
        };

        const showSlide = (i) => {
            slides.style.transform = `translateX(${-i * 100}%)`;
            updateIndicators();
        };

        prev.addEventListener('click', () => {
            index = (index > 0) ? index - 1 : slide.length - 1;
            showSlide(index);
        });

        next.addEventListener('click', () => {
            index = (index < slide.length - 1) ? index + 1 : 0;
            showSlide(index);
        });

        indicators.forEach((ind, i) => {
            ind.addEventListener('click', () => {
                index = i;
                showSlide(index);
            });
});


