// Firestore CRUD Operations
// =====================================================
// Depends on: firebase-init.js (must be loaded first)
// =====================================================


// ============ ORDERS ============

function createOrder(orderData) {
  if (!currentUser) {
    return Promise.resolve({ success: false, error: '로그인이 필요합니다' });
  }

  return db.collection('orders').add({
    userId: currentUser.uid,
    customerName: orderData.customerName,
    customerEmail: orderData.customerEmail,
    customerPhone: orderData.customerPhone || '',
    productId: orderData.productId,
    productName: orderData.productName,
    amount: orderData.amount,
    originalAmount: orderData.originalAmount || orderData.amount,
    couponApplied: orderData.couponApplied || false,
    paymentKey: orderData.paymentKey || '',
    orderId: orderData.orderId,
    status: 'paid',
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(function(orderRef) {
    return { success: true, id: orderRef.id };
  })
  .catch(function(error) {
    return { success: false, error: error.message };
  });
}

function getUserOrders(userId) {
  var uid = userId || (currentUser ? currentUser.uid : null);
  if (!uid) return Promise.resolve([]);

  return db.collection('orders')
    .where('userId', '==', uid)
    .orderBy('createdAt', 'desc')
    .get()
    .then(function(snapshot) {
      return snapshot.docs.map(function(doc) {
        return Object.assign({ id: doc.id }, doc.data());
      });
    })
    .catch(function(error) {
      console.error('Get orders error:', error);
      return [];
    });
}

function getAllOrders(limit) {
  limit = limit || 50;

  return db.collection('orders')
    .orderBy('createdAt', 'desc')
    .limit(limit)
    .get()
    .then(function(snapshot) {
      return snapshot.docs.map(function(doc) {
        return Object.assign({ id: doc.id }, doc.data());
      });
    })
    .catch(function(error) {
      console.error('Get all orders error:', error);
      return [];
    });
}

function updateOrderStatus(orderId, status) {
  return db.collection('orders').doc(orderId).update({
    status: status,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(function() {
    return { success: true };
  })
  .catch(function(error) {
    return { success: false, error: error.message };
  });
}


// ============ PRODUCTS ============

function getProducts() {
  return db.collection('products')
    .orderBy('createdAt', 'desc')
    .get()
    .then(function(snapshot) {
      return snapshot.docs.map(function(doc) {
        return Object.assign({ id: doc.id }, doc.data());
      });
    })
    .catch(function(error) {
      console.error('Get products error:', error);
      return [];
    });
}

function getProductById(productId) {
  return db.collection('products').doc(productId).get()
    .then(function(doc) {
      if (doc.exists) {
        return Object.assign({ id: doc.id }, doc.data());
      }
      return null;
    })
    .catch(function(error) {
      console.error('Get product error:', error);
      return null;
    });
}

function createProduct(data) {
  return db.collection('products').add({
    name: data.name,
    description: data.description || '',
    price: data.price,
    originalPrice: data.originalPrice || null,
    category: data.category || '입문',
    status: data.status || 'active',
    isVisible: data.isVisible !== false,
    features: data.features || [],
    duration: data.duration || '',
    format: data.format || '',
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(function(ref) {
    return { success: true, id: ref.id };
  })
  .catch(function(error) {
    return { success: false, error: error.message };
  });
}

function updateProduct(productId, data) {
  data.updatedAt = firebase.firestore.FieldValue.serverTimestamp();

  return db.collection('products').doc(productId).update(data)
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}

function deleteProduct(productId) {
  return db.collection('products').doc(productId).delete()
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}


// ============ USERS (admin) ============

function getAllUsers(limit) {
  limit = limit || 50;

  return db.collection('users')
    .orderBy('createdAt', 'desc')
    .limit(limit)
    .get()
    .then(function(snapshot) {
      return snapshot.docs.map(function(doc) {
        return Object.assign({ id: doc.id }, doc.data());
      });
    })
    .catch(function(error) {
      console.error('Get all users error:', error);
      return [];
    });
}

function getUserById(userId) {
  return db.collection('users').doc(userId).get()
    .then(function(doc) {
      if (doc.exists) {
        return Object.assign({ id: doc.id }, doc.data());
      }
      return null;
    })
    .catch(function(error) {
      console.error('Get user error:', error);
      return null;
    });
}

function updateUserRole(userId, role) {
  return db.collection('users').doc(userId).update({ role: role })
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}

function updateUserStatus(userId, status) {
  return db.collection('users').doc(userId).update({ status: status })
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}


// ============ CONTENTS ============

function getContents(type, limit) {
  limit = limit || 20;

  var query = db.collection('contents').orderBy('createdAt', 'desc').limit(limit);
  if (type) {
    query = query.where('type', '==', type);
  }

  return query.get()
    .then(function(snapshot) {
      return snapshot.docs.map(function(doc) {
        return Object.assign({ id: doc.id }, doc.data());
      });
    })
    .catch(function(error) {
      console.error('Get contents error:', error);
      return [];
    });
}

function getContentById(contentId) {
  return db.collection('contents').doc(contentId).get()
    .then(function(doc) {
      if (doc.exists) {
        return Object.assign({ id: doc.id }, doc.data());
      }
      return null;
    })
    .catch(function(error) {
      console.error('Get content error:', error);
      return null;
    });
}

function createContent(data) {
  return db.collection('contents').add({
    type: data.type,
    title: data.title,
    body: data.body || '',
    category: data.category || '',
    author: data.author || (userProfile ? userProfile.name : '관리자'),
    status: data.status || 'published',
    rating: data.rating || null,
    productName: data.productName || '',
    views: 0,
    createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(function(ref) {
    return { success: true, id: ref.id };
  })
  .catch(function(error) {
    return { success: false, error: error.message };
  });
}

function updateContent(contentId, data) {
  data.updatedAt = firebase.firestore.FieldValue.serverTimestamp();

  return db.collection('contents').doc(contentId).update(data)
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}

function deleteContent(contentId) {
  return db.collection('contents').doc(contentId).delete()
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}


// ============ SETTINGS ============

function getSettings() {
  return db.collection('settings').doc('site').get()
    .then(function(doc) {
      return doc.exists ? doc.data() : null;
    })
    .catch(function(error) {
      console.error('Get settings error:', error);
      return null;
    });
}

function updateSettings(data) {
  return db.collection('settings').doc('site').set(data, { merge: true })
    .then(function() {
      return { success: true };
    })
    .catch(function(error) {
      return { success: false, error: error.message };
    });
}


// ============ STATS HELPERS ============

function getDashboardStats() {
  var stats = {
    totalUsers: 0,
    newUsersToday: 0,
    totalOrders: 0,
    totalRevenue: 0,
    activeCoaching: 0
  };

  return Promise.all([
    db.collection('users').get(),
    db.collection('orders').get()
  ])
  .then(function(results) {
    var usersSnap = results[0];
    var ordersSnap = results[1];

    stats.totalUsers = usersSnap.size;
    stats.totalOrders = ordersSnap.size;

    ordersSnap.docs.forEach(function(doc) {
      var order = doc.data();
      if (order.status !== 'cancelled' && order.status !== 'refunded') {
        stats.totalRevenue += order.amount || 0;
      }
      if (order.status === 'paid' || order.status === 'preparing') {
        stats.activeCoaching++;
      }
    });

    // Count today's signups
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var todayTimestamp = firebase.firestore.Timestamp.fromDate(today);

    return db.collection('users')
      .where('createdAt', '>=', todayTimestamp)
      .get();
  })
  .then(function(newUsersSnap) {
    stats.newUsersToday = newUsersSnap.size;
    return stats;
  })
  .catch(function(error) {
    console.error('Stats error:', error);
    return null;
  });
}
