// Authentication Functions
// =====================================================
// Depends on: firebase-init.js (must be loaded first)
// =====================================================

// Sign up with email/password
function signUp(email, password, name, phone) {
  return auth.createUserWithEmailAndPassword(email, password)
    .then(function(credential) {
      var user = credential.user;

      // Create user profile in Firestore
      return db.collection('users').doc(user.uid).set({
        name: name,
        email: email,
        phone: phone || '',
        role: 'user',
        status: 'active',
        grade: 'Basic',
        points: 0,
        profileImage: '',
        addresses: [],
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
      }).then(function() {
        // Update display name
        return user.updateProfile({ displayName: name });
      }).then(function() {
        return { success: true, user: user };
      });
    })
    .catch(function(error) {
      return { success: false, error: error.message, code: error.code };
    });
}

// Sign in with email/password
function signIn(email, password) {
  return auth.signInWithEmailAndPassword(email, password)
    .then(function(credential) {
      // Update last login
      return db.collection('users').doc(credential.user.uid).update({
        lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
      }).then(function() {
        return { success: true, user: credential.user };
      });
    })
    .catch(function(error) {
      return { success: false, error: error.message, code: error.code };
    });
}

// Sign out
function signOut() {
  return auth.signOut()
    .then(function() {
      localStorage.removeItem('userRole');
      // Redirect to root
      var base = window.location.pathname.split('/').slice(0, -1);
      if (base[base.length - 1] !== '') {
        // In subdirectory, go up
        window.location.href = window.location.origin + '/';
      } else {
        window.location.reload();
      }
    })
    .catch(function(error) {
      console.error('Sign out error:', error);
    });
}

// Password reset
function resetPassword(email) {
  return auth.sendPasswordResetEmail(email)
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}

// Update user profile in Firestore
function updateUserProfile(data) {
  if (!currentUser) {
    return Promise.resolve({ success: false, error: '로그인이 필요합니다' });
  }

  data.updatedAt = firebase.firestore.FieldValue.serverTimestamp();

  return db.collection('users').doc(currentUser.uid).update(data)
    .then(function() {
      // Refresh local profile
      return db.collection('users').doc(currentUser.uid).get();
    })
    .then(function(doc) {
      userProfile = doc.data();
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}

// Check if current user is admin
function isAdmin() {
  return userProfile && userProfile.role === 'admin';
}

// Require auth - redirect to login if not authenticated
function requireAuth(redirectUrl) {
  if (!currentUser) {
    window.location.href = redirectUrl || '/login.html';
    return false;
  }
  return true;
}

// Require admin - redirect if not admin
function requireAdmin(redirectUrl) {
  if (!currentUser || !isAdmin()) {
    window.location.href = redirectUrl || '/index.html';
    return false;
  }
  return true;
}
