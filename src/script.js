document.querySelectorAll('.view-details').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('foodName').textContent = button.dataset.name;
    document.getElementById('foodPrice').textContent = button.dataset.price;
    document.getElementById('foodDesc').textContent = button.dataset.desc;

    const modal = new bootstrap.Modal(document.getElementById('foodModal'));
    modal.show();
  });
});
