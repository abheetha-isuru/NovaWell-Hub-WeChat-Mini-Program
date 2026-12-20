
Page({
  onLoad() {
    setTimeout(() => {
      const user = wx.getStorageSync('currentUser');

      if (user) {
        // User is already logged in, go to Dashboard
        wx.switchTab({
          url: '/pages/home-karandana/home-karandana'
        });
      } else {
        // Not logged in, go to Login page
        wx.redirectTo({
          url: '/pages/login/login'
        });
      }
    }, 2000); // 2 seconds delay
  }
});
