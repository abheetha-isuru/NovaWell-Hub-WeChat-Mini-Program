Page({
    data: { isPressed: false },
    onPressStart: function() { this.setData({ isPressed: true }); },
    onPressEnd: function() { this.setData({ isPressed: false }); }
  })