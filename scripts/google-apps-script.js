// Dán mã này vào Google Sheet -> Extensions -> Apps Script -> Deploy -> Web app (Anyone)
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Thời gian", "Slug", "Sản phẩm", "Quy cách", "Số lượng", "Tổng tiền",
      "Họ tên", "SĐT", "UTM Source", "UTM Medium", "UTM Campaign",
      "UTM Content", "FBCLID", "Link đặt hàng"
    ]);
  }

  sheet.appendRow([
    new Date(),
    data.slug || "",
    data.productName || "",
    data.variant || "",
    data.quantity || 1,
    data.totalPrice || 0,
    data.name || "",
    "'" + (data.phone || ""),
    data.utm_source || "",
    data.utm_medium || "",
    data.utm_campaign || "",
    data.utm_content || "",
    data.fbclid || "",
    data.sourceUrl || ""
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
