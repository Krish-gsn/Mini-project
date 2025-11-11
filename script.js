document.addEventListener('DOMContentLoaded', function () {
  // contact form submit (simulated)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      if (!name || !email) { alert('Please enter your name and email.'); return; }
      alert(`Thanks ${name}! Message sent (simulated).`);
      contactForm.reset();
    });
  }

  // review form (category pages) - simulated insertion into the chosen product's reviews list
  const reviewForm = document.getElementById('reviewForm');
  if (reviewForm) {
    reviewForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const productId = document.getElementById('productSelect').value;
      const reviewer = document.getElementById('reviewerName').value.trim() || 'Anonymous';
      const rating = document.getElementById('ratingSelect').value;
      const text = document.getElementById('reviewText').value.trim();
      if (!productId || !rating || !text) { alert('Please fill all fields.'); return; }

      // Prefer an explicit reviews-[productId] id if present; otherwise find the product node.
      let reviewsList = document.getElementById('reviews-' + productId);
      if (!reviewsList) {
        const productNode = document.getElementById(productId);
        if (productNode) {
          reviewsList = productNode.querySelector('.reviews-list');
        }
      }

      if (reviewsList) {
        reviewsList.insertAdjacentHTML('afterbegin', buildReviewHTML(rating, text, reviewer));
      } else {
        // fallback: show in console and alert
        console.warn('Could not find reviews list for', productId);
        alert('Review submitted (simulated), but could not append to the page — contact admin.');
      }

      alert('Thank you! Your review has been added (simulated).');
      reviewForm.reset();
    });
  }

  function buildReviewHTML(rating, text, reviewer) {
    const stars = '★'.repeat(Number(rating)) + '☆'.repeat(5 - Number(rating));
    return `<div class="u-review">${stars} — ${escapeHtml(text)} <div style="margin-top:6px;color:var(--muted);font-style:italic">— ${escapeHtml(reviewer)}</div></div>`;
  }

  function escapeHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
  }

  // marquee pause/resume
  const marqueeWrap = document.querySelector('.marquee');
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeWrap && marqueeTrack) {
    marqueeWrap.addEventListener('mouseenter', () => marqueeTrack.style.animationPlayState = 'paused');
    marqueeWrap.addEventListener('mouseleave', () => marqueeTrack.style.animationPlayState = 'running');
  }
});
