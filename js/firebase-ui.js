// Firebase UI Helpers
// =====================================================
// Updates navigation and UI elements based on auth state.
// Include this file on every page after firebase-init.js.
// =====================================================

// Update navigation UI based on auth state
window.addEventListener('authStateChanged', function(e) {
  var user = e.detail.user;
  var profile = e.detail.profile;

  if (user) {
    document.body.classList.remove('logged-out');
    document.body.classList.add('logged-in');

    if (profile) {
      var initials = profile.name ? profile.name.charAt(0) : 'U';

      // Update all avatar elements
      var avatarEls = document.querySelectorAll('.nav-user-avatar');
      avatarEls.forEach(function(el) {
        el.textContent = initials;
      });

      // Update all name elements
      var nameEls = document.querySelectorAll('.nav-user-name');
      nameEls.forEach(function(el) {
        el.textContent = profile.name || '사용자';
      });

      // Update email elements if any
      var emailEls = document.querySelectorAll('.nav-user-email');
      emailEls.forEach(function(el) {
        el.textContent = profile.email || '';
      });

      // Update grade badge elements if any
      var gradeEls = document.querySelectorAll('.nav-user-grade');
      gradeEls.forEach(function(el) {
        el.textContent = profile.grade || 'Basic';
      });

      // Store role for quick admin guard checks
      localStorage.setItem('userRole', profile.role || 'user');

      // Show/hide admin-only elements
      var adminEls = document.querySelectorAll('.admin-only');
      adminEls.forEach(function(el) {
        el.style.display = profile.role === 'admin' ? '' : 'none';
      });
    }
  } else {
    document.body.classList.add('logged-out');
    document.body.classList.remove('logged-in');
    localStorage.removeItem('userRole');

    // Hide admin-only elements
    var adminEls = document.querySelectorAll('.admin-only');
    adminEls.forEach(function(el) {
      el.style.display = 'none';
    });
  }
});

// Attach logout handlers to any element with logout class or id
document.addEventListener('DOMContentLoaded', function() {
  var logoutBtns = document.querySelectorAll('#navLogoutBtn, .logout-btn, [data-action="logout"]');
  logoutBtns.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      signOut();
    });
  });
});

// Helper: Format currency in KRW
function formatCurrency(amount) {
  if (amount == null) return '0원';
  return amount.toLocaleString('ko-KR') + '원';
}

// Helper: Format Firestore timestamp to readable date string
function formatDate(timestamp) {
  if (!timestamp) return '-';
  var date;
  if (timestamp.toDate) {
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else {
    date = new Date(timestamp);
  }
  var y = date.getFullYear();
  var m = String(date.getMonth() + 1).padStart(2, '0');
  var d = String(date.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
}

// Helper: Format timestamp with time
function formatDateTime(timestamp) {
  if (!timestamp) return '-';
  var date;
  if (timestamp.toDate) {
    date = timestamp.toDate();
  } else if (timestamp instanceof Date) {
    date = timestamp;
  } else {
    date = new Date(timestamp);
  }
  var y = date.getFullYear();
  var m = String(date.getMonth() + 1).padStart(2, '0');
  var d = String(date.getDate()).padStart(2, '0');
  var h = String(date.getHours()).padStart(2, '0');
  var min = String(date.getMinutes()).padStart(2, '0');
  return y + '-' + m + '-' + d + ' ' + h + ':' + min;
}

// Helper: Get status badge HTML
function getStatusBadge(status) {
  var colors = {
    'active': '#22c55e',
    'inactive': '#94a3b8',
    'suspended': '#ef4444',
    'paid': '#3b82f6',
    'pending': '#f59e0b',
    'preparing': '#8b5cf6',
    'shipping': '#06b6d4',
    'delivered': '#22c55e',
    'cancelled': '#ef4444',
    'refunded': '#f97316',
    'published': '#22c55e',
    'draft': '#94a3b8',
    'ended': '#ef4444',
    'soldout': '#f59e0b',
    'discontinued': '#94a3b8'
  };
  var labels = {
    'active': '활성',
    'inactive': '비활성',
    'suspended': '정지',
    'paid': '결제완료',
    'pending': '대기',
    'preparing': '준비중',
    'shipping': '배송중',
    'delivered': '배송완료',
    'cancelled': '취소',
    'refunded': '환불',
    'published': '게시',
    'draft': '임시저장',
    'ended': '종료',
    'soldout': '품절',
    'discontinued': '단종'
  };
  var color = colors[status] || '#94a3b8';
  var label = labels[status] || status;
  return '<span style="display:inline-block;padding:2px 8px;border-radius:9999px;font-size:12px;font-weight:500;color:#fff;background:' + color + ';">' + label + '</span>';
}

// Helper: Show a toast notification
function showToast(message, type) {
  type = type || 'info';
  var colors = {
    'success': '#22c55e',
    'error': '#ef4444',
    'info': '#3b82f6',
    'warning': '#f59e0b'
  };

  var toast = document.createElement('div');
  toast.style.cssText = 'position:fixed;top:20px;right:20px;padding:12px 24px;border-radius:8px;color:#fff;font-size:14px;font-weight:500;z-index:10000;opacity:0;transition:opacity 0.3s;background:' + (colors[type] || colors.info) + ';box-shadow:0 4px 12px rgba(0,0,0,0.15);';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Fade in
  requestAnimationFrame(function() {
    toast.style.opacity = '1';
  });

  // Fade out and remove
  setTimeout(function() {
    toast.style.opacity = '0';
    setTimeout(function() {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
}
