Page({
    data: {
      brightness: 65,
      warmth: 40,
      isMenuOpen: false,
      statusBarHeight: 20,
      userName: ''
    },
    onLoad() {
      const windowInfo = wx.getWindowInfo();
      const user = wx.getStorageSync('currentUser');
      
      this.setData({ 
        statusBarHeight: windowInfo.statusBarHeight,
        userName: user ? user.username : 'User'
      });
    },
    toggleMenu() {
      this.setData({ isMenuOpen: !this.data.isMenuOpen });
    },
    onBrightnessChange(e) {
      this.setData({ brightness: e.detail.value });
    },
    onWarmthChange(e) {
      this.setData({ warmth: e.detail.value });
    },
    goToProfile() {
      this.setData({ isMenuOpen: false });
      wx.navigateTo({ url: '/pages/profile/profile' });
    },
    onLogout() {
      this.setData({ isMenuOpen: false });
      wx.showModal({
        title: 'Logout',
        content: 'Are you sure you want to logout?',
        success: (res) => {
          if (res.confirm) {
            wx.removeStorageSync('currentUser');
            wx.reLaunch({ url: '/pages/login/login' });
          }
        }
      });
    }
  })