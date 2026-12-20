Page({
    data: {
      username: '',
      usernameInitial: ''
    },
    onLoad() {
      const user = wx.getStorageSync('currentUser');
      if (user && user.username) {
        this.setData({
          username: user.username,
          usernameInitial: user.username.charAt(0).toUpperCase()
        });
      }
    },
    onLogout() {
      wx.showModal({
        title: 'Logout',
        content: 'Are you sure you want to logout?',
        success: (res) => {
          if (res.confirm) {
            wx.removeStorageSync('currentUser'); // Clear session
            wx.reLaunch({ url: '/pages/login/login' }); // Back to login
          }
        }
      });
    }
  })