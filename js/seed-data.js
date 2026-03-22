// Database Seed Script
// =====================================================
// One-time script to populate Firestore with demo data.
// Run from browser console: seedDatabase()
// Depends on: firebase-init.js, auth.js
// =====================================================

function seedDatabase() {
  if (!currentUser) {
    console.error('Login first before seeding');
    return Promise.resolve();
  }

  console.log('Seeding database...');

  // 1. Set current user as admin
  return db.collection('users').doc(currentUser.uid).update({
    role: 'admin',
    grade: 'Premium'
  })
  .then(function() {
    console.log('Set current user as admin');

    // 2. Seed products
    var products = [
      {
        name: 'AI 첫걸음 코칭',
        price: 350000,
        category: '입문',
        status: 'active',
        isVisible: true,
        duration: '4주',
        format: '그룹 강의 (최대 8명)',
        description: 'AI를 처음 접하는 분들을 위한 입문 과정입니다.',
        features: ['AI 기초 개념 학습', 'ChatGPT 실습', '나만의 AI 도구 찾기', '주 1회 온라인 강의']
      },
      {
        name: '1:1 맞춤 코칭',
        price: 890000,
        originalPrice: 1200000,
        category: '성장',
        status: 'active',
        isVisible: true,
        duration: '8주',
        format: '1:1 코칭',
        description: '개인 맞춤형 AI 활용 전략을 설계해드립니다.',
        features: ['업종별 AI 전략 설계', '주 2회 1:1 코칭', '실전 프로젝트 수행', '수익화 모델 구축', '8주 후 피드백 리포트']
      },
      {
        name: 'AI 출간작가 과정',
        price: 1200000,
        category: '성장',
        status: 'active',
        isVisible: true,
        duration: '12주',
        format: '그룹 + 1:1 병행',
        description: 'AI를 활용하여 책을 집필하고 출간하는 과정입니다.',
        features: ['아이디어 → 목차 구성', 'AI 활용 집필 실습', '편집 및 퇴고 지도', '출판사 연결 지원', '공저 작가 커뮤니티']
      },
      {
        name: '프리미엄 올인원',
        price: 2900000,
        originalPrice: 3440000,
        category: '프리미엄',
        status: 'active',
        isVisible: true,
        duration: '24주',
        format: '1:1 전담 코칭',
        description: '모든 과정을 포함한 프리미엄 패키지입니다.',
        features: ['1:1 코칭 전 과정 포함', '출간작가 과정 포함', '수익화 비즈니스 설계', '전담 코치 배정', 'VIP 커뮤니티 입장', '6개월 사후 관리']
      },
      {
        name: '테스트 결제 (100원)',
        price: 100,
        category: '입문',
        status: 'active',
        isVisible: true,
        duration: '테스트',
        format: '테스트',
        description: '결제 시스템 테스트용 상품입니다.',
        features: ['결제 위젯 테스트', '성공/실패 페이지 확인', '실제 과금 없음']
      }
    ];

    var productPromises = products.map(function(p) {
      return db.collection('products').add(Object.assign({}, p, {
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }));
    });

    return Promise.all(productPromises);
  })
  .then(function(refs) {
    console.log('Products seeded: ' + refs.length);

    // 3. Seed site settings
    return db.collection('settings').doc('site').set({
      siteName: 'Magent',
      description: 'AI를 내 일에 활용하는 방법을 큐레이션해드립니다',
      contactPhone: '02-1234-5678',
      contactEmail: 'contact@magent.kr',
      businessNumber: '828-75-00406',
      instagram: '@magent_ai',
      youtube: '@magent',
      blog: 'https://blog.magent.kr',
      payments: {
        card: true,
        bank: true,
        kakao: true,
        naver: false
      },
      fees: {
        pg: 3.5,
        vat: 10
      },
      notifications: {
        admin: {
          newOrder: true,
          newSignup: true,
          refund: true,
          lowStock: false
        },
        customer: {
          orderConfirm: true,
          shippingStart: true,
          shippingComplete: true,
          marketing: false
        }
      }
    });
  })
  .then(function() {
    console.log('Settings seeded');

    // 4. Seed sample contents
    var contents = [
      {
        type: 'notice',
        title: '3월 프리미엄 과정 오픈 안내',
        body: '프리미엄 올인원 과정이 3월에 새로 오픈합니다. 기존 수강생 분들은 20% 할인 혜택을 받으실 수 있습니다. 자세한 내용은 코칭 페이지를 확인해주세요.',
        status: 'published',
        author: '관리자',
        category: '안내'
      },
      {
        type: 'notice',
        title: '시스템 점검 안내 (3/25)',
        body: '3월 25일 오전 2시~6시 시스템 점검이 예정되어 있습니다. 해당 시간에는 서비스 이용이 제한될 수 있습니다.',
        status: 'published',
        author: '관리자',
        category: '점검'
      },
      {
        type: 'blog',
        title: 'AI 시작하기: 40대를 위한 완벽 가이드',
        body: 'AI가 어렵게 느껴지시나요? 40대 이상도 쉽게 따라할 수 있는 AI 활용법을 소개합니다. ChatGPT부터 시작해서 실무에 바로 적용할 수 있는 팁들을 알려드립니다.',
        category: 'AI 입문',
        status: 'published',
        author: '김진수'
      },
      {
        type: 'blog',
        title: 'AI로 업무 시간 50% 줄이는 방법',
        body: '반복적인 업무를 AI에게 맡기면 어떨까요? 실제 사례를 통해 업무 효율화 방법을 알아봅니다.',
        category: 'AI 활용',
        status: 'published',
        author: '김진수'
      },
      {
        type: 'review',
        title: '1:1 코칭 후기',
        body: '60살에 AI를 배울 수 있을지 걱정했는데 정말 잘 배웠습니다. 코치님이 눈높이에 맞춰서 설명해주셔서 이해가 잘 됐어요. 이제 혼자서도 ChatGPT를 활용할 수 있게 되었습니다.',
        rating: 5,
        productName: '1:1 맞춤 코칭',
        status: 'published',
        author: '이수진'
      },
      {
        type: 'review',
        title: 'AI 첫걸음 수강 후기',
        body: '그룹 강의라서 다른 수강생들과 함께 배울 수 있어서 좋았습니다. 실습 위주의 수업이라 바로 적용할 수 있었어요.',
        rating: 4,
        productName: 'AI 첫걸음 코칭',
        status: 'published',
        author: '박영호'
      },
      {
        type: 'banner',
        title: '봄맞이 할인 이벤트',
        body: '3월 한정! 전 과정 15% 할인',
        status: 'published',
        author: '관리자',
        category: '이벤트'
      }
    ];

    var contentPromises = contents.map(function(c) {
      return db.collection('contents').add(Object.assign({}, c, {
        views: Math.floor(Math.random() * 1000),
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }));
    });

    return Promise.all(contentPromises);
  })
  .then(function(refs) {
    console.log('Contents seeded: ' + refs.length);
    console.log('Database seeding complete!');
  })
  .catch(function(error) {
    console.error('Seeding error:', error);
  });
}

// Helper to clear all seeded data (use with caution)
function clearDatabase() {
  if (!confirm('WARNING: This will delete ALL data from products, contents, and settings. Continue?')) {
    return Promise.resolve();
  }

  console.log('Clearing database...');

  var collections = ['products', 'contents'];
  var deletePromises = collections.map(function(collName) {
    return db.collection(collName).get().then(function(snapshot) {
      var batch = db.batch();
      snapshot.docs.forEach(function(doc) {
        batch.delete(doc.ref);
      });
      return batch.commit();
    });
  });

  // Also delete settings doc
  deletePromises.push(
    db.collection('settings').doc('site').delete()
  );

  return Promise.all(deletePromises)
    .then(function() {
      console.log('Database cleared!');
    })
    .catch(function(error) {
      console.error('Clear error:', error);
    });
}
