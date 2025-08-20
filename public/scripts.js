/* JavaScript */
// Initialize application
window.onload = function() {
  console.log('Application initialized');
  // Event listener for form submissions
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      console.log('Form submitted:', event.target);
    });
  });

  // Sample function to show notifications
  function showNotification(message) {
    alert(message);
  }

  // Example usage
  showNotification('Welcome to the application!');
};