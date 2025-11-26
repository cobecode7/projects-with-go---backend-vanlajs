<!-- مكون الإشعارات -->
<script>
  export let notification;
  export let remove;

  // تحديد نوع الإشعار
  $: typeClass = notification.type === 'success' ? 'success' :
                  notification.type === 'error' ? 'error' :
                  notification.type === 'warning' ? 'warning' : 'info';

  // تحديد الأيقونة المناسبة
  $: iconClass = notification.type === 'success' ? 'success-icon' :
                 notification.type === 'error' ? 'error-icon' :
                 notification.type === 'warning' ? 'warning-icon' : 'info-icon';
</script>

<div class="notification {typeClass}" on:click={remove(notification.id)}>
  <span class="{iconClass}"></span>
  <span class="message">{notification.message}</span>
  <button class="close-btn" on:click={remove(notification.id)}>×</button>
</div>

<style>
  .notification {
    display: flex;
    align-items: center;
    padding: 1rem;
    margin-bottom: 0.5rem;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    background-color: white;
    cursor: pointer;
    animation: slideIn 0.3s ease-out;
  }

  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  .notification:hover {
    transform: translateX(-5px);
  }

  .notification.info {
    border-right: 4px solid #17a2b8;
  }

  .notification.success {
    border-right: 4px solid #28a745;
  }

  .notification.warning {
    border-right: 4px solid #ffc107;
  }

  .notification.error {
    border-right: 4px solid #dc3545;
  }

  .message {
    flex: 1;
    margin-right: 0.5rem;
  }

  .close-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #6c757d;
    padding: 0;
    line-height: 1;
  }
</style>
