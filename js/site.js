(function () {
  var trigger = document.querySelector('[data-sidebar-toggle]');
  var sidebar = document.querySelector('[data-sidebar]');
  var backdrop = document.querySelector('[data-sidebar-backdrop]');
  if (trigger && sidebar) {
    function setOpen(open) {
      sidebar.classList.toggle('is-open', open);
      if (backdrop) backdrop.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    }
    trigger.addEventListener('click', function () {
      setOpen(!sidebar.classList.contains('is-open'));
    });
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setOpen(false);
      });
    }
  }

  // Professional Contact Us Modal (Gmail + Telegram)
  var modal = document.createElement('div');
  modal.className = 'contact-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'contact-modal-title');
  modal.innerHTML =
    '<div class="contact-dialog">' +
    '  <button type="button" class="contact-dialog__close" aria-label="关闭窗口" data-contact-close>✕</button>' +
    '  <p class="contact-dialog__kicker">Official Contact · sujichang.blog</p>' +
    '  <h2 id="contact-modal-title" class="contact-dialog__title">联络我们 · 商务合作与内容勘误</h2>' +
    '  <p class="contact-dialog__desc">欢迎就机场品牌收录核验、测评数据更新、选型咨询或商务合作与我们直接取得联系，通常将在 24 小时内回复。</p>' +
    '  <div class="contact-channels">' +
    '    <div class="contact-channel">' +
    '      <div class="contact-channel__info">' +
    '        <span class="contact-channel__label">Telegram 官方直连（优先推荐）</span>' +
    '        <span class="contact-channel__val">@xintangtang</span>' +
    '      </div>' +
    '      <div class="contact-channel__btns">' +
    '        <button type="button" class="btn btn-outline" style="padding:0.36rem 0.65rem;font-size:0.8rem;" data-copy="@xintangtang">复制</button>' +
    '        <a class="btn btn-primary" style="padding:0.36rem 0.78rem;font-size:0.8rem;" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">打开 TG ↗</a>' +
    '      </div>' +
    '    </div>' +
    '    <div class="contact-channel">' +
    '      <div class="contact-channel__info">' +
    '        <span class="contact-channel__label">Gmail 商务与勘误邮箱</span>' +
    '        <span class="contact-channel__val">xintangtang888@gmail.com</span>' +
    '      </div>' +
    '      <div class="contact-channel__btns">' +
    '        <button type="button" class="btn btn-outline" style="padding:0.36rem 0.65rem;font-size:0.8rem;" data-copy="xintangtang888@gmail.com">复制</button>' +
    '        <a class="btn btn-primary" style="padding:0.36rem 0.78rem;font-size:0.8rem;" href="mailto:xintangtang888@gmail.com?subject=%5Bsujichang.blog%5D%20%E5%95%86%E5%8A%A1%E5%90%88%E4%BD%9C%2F%E5%92%A8%E8%AF%A2">发邮件 ↗</a>' +
    '      </div>' +
    '    </div>' +
    '  </div>' +
    '  <p class="contact-dialog__note">安全提示：来信或私信沟通时，请勿发送个人账号密码、完整订阅链接或支付凭据。</p>' +
    '</div>';
  document.body.appendChild(modal);

  function openModal() {
    modal.classList.add('is-open');
  }
  function closeModal() {
    modal.classList.remove('is-open');
  }

  document.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-contact-open]');
    if (openBtn) {
      e.preventDefault();
      openModal();
      return;
    }
    if (e.target.closest('[data-contact-close]') || e.target === modal) {
      closeModal();
      return;
    }
    var copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      var text = copyBtn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      }
      var old = copyBtn.textContent;
      copyBtn.textContent = '已复制';
      setTimeout(function () {
        copyBtn.textContent = old;
      }, 1500);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  // Reading progress bar & back-to-top button
  var bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.textContent = '↑ 顶部';
  topBtn.setAttribute('aria-label', '返回页面顶部');
  document.body.appendChild(topBtn);

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener(
    'scroll',
    function () {
      var doc = document.documentElement;
      var scrollTop = window.scrollY || doc.scrollTop;
      var maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll > 120) {
        bar.style.width = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) + '%';
      }
      topBtn.classList.toggle('is-visible', scrollTop > 360);
    },
    { passive: true }
  );
})();
