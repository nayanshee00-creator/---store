document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.add-to-cart');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.parentElement.querySelector('h4').innerText;
            alert(`Flexo says: ${productName} আপনার ব্যাগে যোগ করা হয়েছে!`);
        });
    });
});
