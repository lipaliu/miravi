(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const query = new URLSearchParams(location.search);
  const invitation = query.get('invitation') || '', wechatTicket = query.get('wechat_ticket') || '';
  if (invitation || wechatTicket) {
    const visible = new URLSearchParams(location.search);
    visible.delete('invitation'); visible.delete('wechat_ticket');
    history.replaceState(null, '', location.pathname + (visible.size ? '?' + visible.toString() : ''));
  }
  const error = $('login-error'), entryError = $('login-entry-error'), dialog = $('login-dialog');
  const phoneForm = $('auth-phone-form'), passwordForm = $('login-form');
  const consent = $('auth-consent'), accepted = phoneForm.elements.accepted;
  const wechatButton = $('auth-wechat');
  const wechatSmsUnavailable = '首次绑定微信需要短信验证。短信服务暂不可用，请使用密码登录或稍后重试。';
  let options = {}, mode = query.get('mode') === 'password' ? 'password' : 'sms';
  if (wechatTicket) mode = 'wechat';
  if (invitation) mode = 'invite';
  let busy = false;
  const purpose = () => mode === 'sms' ? 'login' : mode;
  const sms = window.hostAuth.smsControl($('auth-captcha'), $('auth-send'), phoneForm.elements.phone, purpose,
    () => invitation || wechatTicket);
  function writeError(target, message, fallback = '本次操作未完成，请稍后重试。') {
    target.textContent = message ? (window.supportUI?.publicErrorMessage?.(message, fallback) || fallback) : '';
    target.hidden = !message;
  }
  function showError(message) { writeError(error, message); }
  function showEntryError(message, fallback) { writeError(dialog.open ? error : entryError, message, fallback); }
  function showConsent(required) {
    consent.hidden = !required;
    accepted.required = required;
    accepted.checked = false;
  }
  const smsStatus = () => options.registration_enabled
    ? '首次使用的手机号可在验证后创建账号。'
    : '已绑定手机号的账号可使用验证码登录。';
  const wechatStatus = '验证已绑定的手机号可关联原账号。';
  for (const form of [phoneForm, passwordForm]) form.addEventListener('input', () => {
    if (!busy) showError('');
  });
  phoneForm.elements.phone.addEventListener('input', () => {
    if (['sms', 'wechat'].includes(mode) && !consent.hidden) {
      showConsent(false);
      $('auth-status').textContent = mode === 'sms' ? smsStatus() : wechatStatus;
    }
  });
  window.addEventListener('auth-form-error', event => showError(event.detail));
  function destination() {
    try {
      const value = query.get('next') || '/', decoded = decodeURIComponent(value);
      if (!decoded.startsWith('/') || decoded.startsWith('//') || /[\\\x00-\x1f]/.test(decoded)) return '/';
      const url = new URL(value, location.origin);
      return url.origin === location.origin && !['/login', '/register'].includes(url.pathname) ? url.pathname + url.search + url.hash : '/';
    } catch (_) { return '/'; }
  }
  function switchMode(value) {
    if (busy) return;
    if (value === 'wechat' && !options.sms_enabled) value = 'password';
    if (value === 'sms' && !options.sms_enabled) value = 'password';
    if ((invitation || wechatTicket) && value !== 'password') value = invitation ? 'invite' : 'wechat';
    mode = value; sms.reset(); showError('');
    const titles = {sms:'欢迎回到 miraduo', password:'欢迎回到 miraduo', reset:'找回登录密码', invite:'开通你的工作台账号', wechat:'绑定微信与手机号'};
    $('login-title').textContent = titles[mode] || titles.sms;
    $('login-description').textContent = ({reset:'验证已绑定的手机号，设置新的登录密码。', invite:'验证指定手机号，接受管理员的账号邀请。', wechat:'验证手机号，继续使用同一个 miraduo 账号。'})[mode] || '登录后继续管理你的素材、作品和创作任务。';
    phoneForm.hidden = mode === 'password'; passwordForm.hidden = mode !== 'password';
    const reset = mode === 'reset';
    showConsent(mode === 'invite');
    $('auth-new-password').hidden = !reset;
    phoneForm.elements.password.value = ''; phoneForm.elements.confirm_password.value = '';
    phoneForm.elements.password.required = reset; phoneForm.elements.confirm_password.required = reset;
    $('auth-phone-submit').textContent = ({reset:'重置密码并登录', invite:'接受邀请并登录', wechat:'绑定微信并登录'})[mode] || '登录';
    const specialEntry = !!(invitation || wechatTicket);
    const smsAvailable = options.sms_enabled && !specialEntry;
    $('auth-status').textContent = ({
      invite:'请验证邀请指定的手机号，接入管理员已配置的业务账号。', wechat:wechatStatus,
      reset:'请验证账号已绑定的手机号；旧账号未绑定号码时请联系管理员。',
      sms:smsStatus(), password:smsAvailable ? '也可以使用短信验证码登录。' : ''})[mode] || '';
    $('auth-phone-submit').disabled = !options.sms_enabled;
    $('auth-sms-entry').hidden = !smsAvailable;
    $('auth-login-methods').hidden = !smsAvailable && mode === 'password';
    document.querySelectorAll('.auth-tabs button[data-auth-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.authMode === mode)));
    $('auth-send').hidden = !options.sms_enabled;
    $('auth-reset-entry').hidden = mode !== 'password' || !smsAvailable;
    $('auth-wechat-row').hidden = !options.wechat_enabled || !!invitation;
    wechatButton.textContent = mode === 'wechat' ? '重新扫码' : '微信扫码登录';
    if ($('login-dialog').open) (mode === 'password' ? passwordForm.elements.username : phoneForm.elements.phone).focus();
  }
  document.querySelectorAll('button[data-auth-mode]').forEach(button => button.addEventListener('click', () => switchMode(button.dataset.authMode)));
  $('auth-send').addEventListener('click', async () => {
    showError('');
    try {
      const result = await sms.send();
      if (result?.requires_captcha) $('auth-status').textContent = '请先完成图形验证，再获取短信验证码。';
      else if (result?.cooldown_message) $('auth-status').textContent = result.cooldown_message;
      else if (result) {
        if (['sms', 'wechat'].includes(mode)) showConsent(false);
        $('auth-status').textContent = '验证码已发送，5 分钟内有效。';
        phoneForm.elements.code.focus();
      }
    } catch (reason) { showError(reason.message); }
  });
  function finish(data) {
    if (data?.needs_consent === true && typeof data.policy_version === 'string' && data.policy_version) {
      options.policy_version = data.policy_version;
      showConsent(true);
      $('auth-status').textContent = '手机号已验证。首次登录请同意协议，然后继续登录。';
      accepted.focus();
      return;
    }
    if (typeof data?.user?.id !== 'string' || !data.user.id.trim()) {
      throw new Error('暂时无法确认登录结果，请重试。');
    }
    window.accountUI.announceLogin(data.user);
    phoneForm.reset(); passwordForm.reset(); location.replace(destination());
  }
  async function submit(event, action) {
    event.preventDefault(); if (busy) return;
    busy = true; showError('');
    const button = event.currentTarget.querySelector('[type=submit]');
    button.disabled = true; const label = button.textContent; button.textContent = '正在处理…';
    try { finish(await action()); }
    catch (reason) {
      showError(mode === 'password' && reason.status === 401 ? '手机号、用户名或密码不正确，请重试。' : reason.message);
    }
    finally { busy = false; button.disabled = false; button.textContent = label; }
  }
  passwordForm.addEventListener('submit', event => submit(event, () => window.hostAuth.read('/api/auth/login', {
    username:passwordForm.elements.username.value.trim(), password:passwordForm.elements.password.value,
  })).finally(() => { passwordForm.elements.password.value = ''; }));
  phoneForm.addEventListener('submit', event => submit(event, () => {
    const password = phoneForm.elements.password.value;
    if (mode === 'reset') {
      const error = window.hostAuth.newPasswordError(password);
      if (error) throw new Error(error);
    }
    if (password && password !== phoneForm.elements.confirm_password.value) throw new Error('两次输入的密码不一致。');
    const endpoint = ({sms:'phone-login', reset:'reset-password', invite:'accept-invitation', wechat:'wechat/bind'})[mode];
    return window.hostAuth.read('/api/auth/' + endpoint, {phone:phoneForm.elements.phone.value.trim(),
      challenge_id:sms.proof(), code:phoneForm.elements.code.value.trim(), password,
      accepted:accepted.checked, policy_version:options.policy_version, context:invitation || wechatTicket});
  }));
  wechatButton.addEventListener('click', async () => {
    if (busy || wechatButton.disabled || !options.wechat_enabled) return;
    wechatButton.disabled = true; showError('');
    try { const data = await window.hostAuth.read('/api/auth/wechat/start', {next:destination()}); location.assign(data.url); }
    catch (reason) { showError(reason.message); }
    finally { wechatButton.disabled = false; }
  });
  window.accountReady.then(account => {
    const target = destination();
    if ((!account.auth_enabled || account.user) && target !== location.pathname) location.replace(target);
  }).catch(reason => showEntryError(reason, '暂时无法确认登录状态，请刷新页面后重试。'));
  window.hostAuth.read('/api/auth/options', undefined, 'GET').then(data => {
    if (typeof data?.sms_enabled !== 'boolean') throw new Error('登录选项暂时无法读取，可先使用密码登录。');
    const firstBindingUnavailable = mode === 'wechat' && !data.sms_enabled;
    options = data;
    switchMode(mode);
    const wechatError = query.get('wechat_error');
    if (wechatError === 'sms' || firstBindingUnavailable) showEntryError(wechatSmsUnavailable);
    else if (wechatError) showEntryError('微信授权未完成或已失效，请重新扫码。');
  }).catch(reason => { mode = 'password'; switchMode(mode); showEntryError(reason, '登录选项暂时无法读取，可先使用密码登录。'); });
  if (query.has('mode') || invitation || wechatTicket) dialog.showModal();
  passwordForm.elements.password.addEventListener('keyup', event => { $('auth-capslock').hidden = !event.getModifierState?.('CapsLock'); });
  passwordForm.elements.password.addEventListener('blur', () => { $('auth-capslock').hidden = true; });
})();
