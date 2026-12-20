Page({
  data: {
    isRegister: false,
    username: '',
    password: ''
  },
  toggleMode() {
    this.setData({ isRegister: !this.data.isRegister });
  },
  onUsernameInput(e) {
    this.setData({ username: e.detail.value });
  },
  onPasswordInput(e) {
    this.setData({ password: e.detail.value });
  },
  onSubmit() {
    const { username, password, isRegister } = this.data;
    if (!username || !password) {
      wx.showToast({ title: 'Please fill all fields', icon: 'none' });
      return;
    }

    if (isRegister) {
      // Register Logic: Save to Local Storage
      wx.setStorageSync('savedUser', { username, password });
      wx.showToast({ title: 'Registered Successfully!', icon: 'success' });
      this.setData({ isRegister: false }); // Switch to login mode
    } else {
      // Login Logic: Check against Local Storage
      const savedUser = wx.getStorageSync('savedUser');
      if (savedUser && savedUser.username === username && savedUser.password === password) {
        wx.setStorageSync('currentUser', { username }); // Save session
        wx.showToast({ title: 'Login Successful', icon: 'success' });
        
        // FIX: Redirect to the newly renamed folder using reLaunch
        setTimeout(() => {
          wx.reLaunch({ 
            url: '/pages/home-karandana/home-karandana' 
          });
        }, 1000);
        
      } else {
        wx.showToast({ title: 'Invalid Credentials', icon: 'error' });
      }
    }
  }
})