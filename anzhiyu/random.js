var posts=["2026/01/25/2025-summary/","2026/01/25/stm32-gpio-led/","2026/01/25/quick-sort/","2025/12/12/hello-world/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };