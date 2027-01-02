// ★ アプリ一覧：追加はこのファイルだけ（home.html と app.html で共通）
// trusted: 自分のページ / admin: 管理者にだけ表示
export const APPS = [
  { name: 'LINEに送る', url: 'dengon.html', icon: '✉', trusted: true },
  { name: '本人確認', url: 'verify.html', icon: '🪪', trusted: true },
  { name: '地図', url: 'https://www.openstreetmap.org/export/embed.html' },
  { name: '管理画面', url: 'admin.html', icon: '🛡', trusted: true, admin: true },
];
