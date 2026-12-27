// 《時光留痕》每日提醒：收到推播顯示通知，點通知回遊戲。
self.addEventListener("push", function (event) {
  var data = { title: "時光留痕・今日一題開了", body: "今天的老場景等你破案。", url: "./" };
  try { if (event.data) data = Object.assign(data, event.data.json()); } catch (e) {}
  event.waitUntil(self.registration.showNotification(data.title, {
    body: data.body,
    tag: "shiguang-daily",
    data: { url: data.url || "./" },
  }));
});
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if ("focus" in list[i]) return list[i].focus();
    }
    return clients.openWindow(url);
  }));
});
