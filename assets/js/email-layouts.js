/* Bryce Mountain Getaways — designed e-mail layouts for the Guests composer
   (/manage.html → Guests & messages).

   The owner still writes a plain-text message. A layout wraps that text in a
   designed, e-mail-safe HTML page: tables, inline styles only, no web fonts or
   background images (Gmail and Outlook strip or ignore those), and photos
   loaded from the live site by absolute URL so they show up in any inbox.

   The photos live in assets/img/email/ and only load once this is deployed to
   main (www.brycemountaingetaways.com).

   window.BMGEmailLayouts.winter({ text, unsubHtml }) returns
   { html, plain } — the HTML for the e-mail and the plain-text offer lines. */
(function () {
  "use strict";

  var SITE = "https://www.brycemountaingetaways.com/";
  var IMG = SITE + "assets/img/email/";
  var BOOK = SITE + "#homes";

  // The winter offer. Change these two numbers to change the e-mail.
  var WINTER_OFFER = { amount: 100, code: "WINTER100", monthsLabel: "December or January", endsLabel: "January 31, 2027" };
  // "Check dates & book" opens the Cabin's calendar with the code ready to use.
  var CALENDAR = SITE + "index.html?cal=chalet&promo=" + WINTER_OFFER.code + "#homes";

  var C = {
    night: "#16302a", pine: "#2c453a", snow: "#ffffff", bone: "#f7f5f1",
    ink: "#1b1d1b", body: "#454843", muted: "#7a7d76", gold: "#c9a85c",
    holly: "#a8442f", hairline: "#e3e0d8"
  };
  var SERIF = "Georgia,'Times New Roman',serif";
  var SANS = "'Helvetica Neue',Helvetica,Arial,sans-serif";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // Plain text → paragraphs, with bare links made clickable.
  function paragraphs(text) {
    return String(text).trim().split(/\n\s*\n/).map(function (p) {
      var h = esc(p.trim()).replace(/\n/g, "<br>")
        .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:' + C.holly + ';">$1</a>');
      return '<p style="margin:0 0 16px;font-family:' + SANS + ';font-size:16px;line-height:1.6;color:' + C.body + ';">' + h + "</p>";
    }).join("");
  }

  function flakes(color, size) {
    return '<div style="font-family:' + SANS + ';font-size:' + size + 'px;letter-spacing:10px;color:' + color + ';line-height:1;">&#10052; &#10022; &#10052; &#10022; &#10052;</div>';
  }

  function offerCard(bg, amount, label, sub, maxw, code) {
    return '<div style="display:inline-block;vertical-align:top;width:100%;max-width:' + (maxw || 262) + 'px;margin:0 6px 12px;">' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:' + bg + ';border-radius:6px;">' +
      '<tr><td align="center" style="padding:22px 16px 20px;border:2px solid ' + C.gold + ';border-radius:6px;">' +
        '<div style="font-family:' + SANS + ';font-size:11px;letter-spacing:3px;text-transform:uppercase;color:' + C.gold + ';">' + label + "</div>" +
        '<div style="font-family:' + SERIF + ';font-size:48px;line-height:1.1;color:' + C.snow + ';margin:6px 0 2px;">$' + amount + ' <span style="font-size:22px;">off</span></div>' +
        '<div style="font-family:' + SANS + ';font-size:14px;color:' + C.snow + ';opacity:.9;">' + sub + "</div>" +
        (code ? '<div style="display:inline-block;margin-top:14px;padding:8px 18px;border:2px dashed ' + C.gold + ';border-radius:4px;font-family:' + SANS + ';font-size:12px;letter-spacing:2px;color:' + C.snow + ';">PROMO CODE <strong style="font-size:18px;letter-spacing:3px;">' + code + '</strong></div>' : "") +
      "</td></tr></table></div>";
  }

  function homeCard(img, name, specs, line, url) {
    return '<div style="display:inline-block;vertical-align:top;width:100%;max-width:262px;margin:0 6px 16px;text-align:left;">' +
      '<a href="' + url + '"><img src="' + img + '" width="262" alt="' + esc(name) + '" style="display:block;width:100%;max-width:262px;height:auto;border:0;border-radius:4px;"></a>' +
      '<div style="font-family:' + SERIF + ';font-size:22px;color:' + C.ink + ';margin:12px 0 2px;">' + name + "</div>" +
      '<div style="font-family:' + SANS + ';font-size:11px;letter-spacing:2px;text-transform:uppercase;color:' + C.muted + ';margin-bottom:6px;">' + specs + "</div>" +
      '<div style="font-family:' + SANS + ';font-size:14px;line-height:1.5;color:' + C.body + ';">' + line + "</div></div>";
  }

  function button(label, url, bg) {
    return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr>' +
      '<td align="center" bgcolor="' + bg + '" style="border-radius:4px;">' +
      '<a href="' + url + '" style="display:inline-block;padding:15px 34px;font-family:' + SANS + ';font-size:13px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;color:' + C.snow + ';text-decoration:none;border-radius:4px;">' + label + "</a>" +
      "</td></tr></table>";
  }

  function winter(o) {
    var amt = WINTER_OFFER.amount;
    var html =
      '<div style="margin:0;padding:0;background:' + C.night + ';">' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:' + C.night + ';"><tr><td align="center" style="padding:24px 10px;">' +
      '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:' + C.bone + ';">' +

      // Header
      '<tr><td align="center" style="background:' + C.pine + ';padding:30px 24px 26px;">' +
        flakes(C.gold, 14) +
        '<div style="font-family:' + SANS + ';font-size:11px;letter-spacing:5px;text-transform:uppercase;color:' + C.snow + ';margin:18px 0 8px;">Bryce Mountain Getaways</div>' +
        '<div style="font-family:' + SERIF + ';font-size:38px;line-height:1.15;color:' + C.snow + ';">Winter at Bryce Resort</div>' +
        '<div style="font-family:' + SERIF + ';font-style:italic;font-size:18px;color:' + C.gold + ';margin-top:8px;">Happy holidays from Jonathan &amp; Anna</div>' +
      "</td></tr>" +

      // Hero
      '<tr><td style="line-height:0;font-size:0;"><a href="' + CALENDAR + '"><img src="' + IMG + 'winter-hero.jpg" width="600" alt="Skiers on the slopes at Bryce Resort" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></a></td></tr>' +
      '<tr><td style="height:4px;line-height:4px;font-size:0;background:' + C.holly + ';">&nbsp;</td></tr>' +
      '<tr><td style="height:2px;line-height:2px;font-size:0;background:' + C.gold + ';">&nbsp;</td></tr>' +

      // Owner's message
      '<tr><td style="padding:34px 40px 14px;">' + paragraphs(o.text) + "</td></tr>" +

      // Offer
      '<tr><td align="center" style="padding:8px 24px 8px;">' +
        flakes(C.holly, 12) +
        '<div style="font-family:' + SERIF + ';font-size:28px;color:' + C.ink + ';margin:12px 0 18px;">Our winter gift to you</div>' +
        '<div style="font-size:0;text-align:center;">' +
          offerCard(C.holly, amt, "December &amp; January", "a stay in " + WINTER_OFFER.monthsLabel, 380, WINTER_OFFER.code) +
        "</div>" +
        '<p style="margin:8px 20px 22px;font-family:' + SANS + ';font-size:14px;line-height:1.55;color:' + C.body + ';">Book direct on our website and enter the code when you request your dates. It comes off your total automatically.</p>' +
        '<p style="margin:-12px 20px 22px;font-family:' + SANS + ';font-size:12px;line-height:1.5;color:' + C.muted + ';">For stays from now through ' + WINTER_OFFER.endsLabel + ' only. One discount per stay; can&rsquo;t be combined with other offers, including the first-booking $50. Valid only on bookings made directly at brycemountaingetaways.com; it does not apply to bookings on Airbnb, VRBO, Booking.com or any other site.</p>' +
        button("Check dates &amp; book", CALENDAR, C.holly) +
      "</td></tr>" +

      // Bryce Resort
      '<tr><td style="padding:36px 40px 10px;">' +
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ' + C.hairline + ';"><tr><td align="center" style="padding-top:30px;">' +
          '<div style="font-family:' + SANS + ';font-size:11px;letter-spacing:4px;text-transform:uppercase;color:' + C.holly + ';">Steps from the slopes</div>' +
          '<div style="font-family:' + SERIF + ';font-size:26px;line-height:1.25;color:' + C.ink + ';margin:8px 0 12px;">Ski Bryce Resort all day, then come home to the fire</div>' +
          '<p style="margin:0;font-family:' + SANS + ';font-size:15px;line-height:1.6;color:' + C.body + ';">Our two homes sit side by side on Aspen Way at Bryce Resort in Basye, Virginia, a short walk from the ski runs. Skip the parking lot, warm up by the fire, and gather the whole crew under one roof for the holidays.</p>' +
        "</td></tr></table>" +
      "</td></tr>" +

      // Homes
      '<tr><td align="center" style="padding:22px 24px 14px;"><div style="font-size:0;text-align:center;">' +
        homeCard(IMG + "cabin.jpg", "The Cabin", "4 BR &middot; 3 BA &middot; Sleeps 10",
          "New for 2026. Hot tub, fire pit and fire table, heated bathroom floors, and a 2-minute walk to the ski run.", SITE + "the-modern.html") +
        homeCard(IMG + "chalet.jpg", "The Chalet", "5 BR &middot; 3 BA &middot; Sleeps 10",
          "Guest Favorite, 4.99&#9733;. Sunken lounge with a fireplace, a game room with pool table, and a 5-minute walk to the slopes.", SITE + "the-chalet.html") +
      "</div></td></tr>" +

      '<tr><td align="center" style="padding:6px 24px 38px;">' + button("See both homes", BOOK, C.pine) + "</td></tr>" +

      // Footer
      '<tr><td align="center" style="background:' + C.pine + ';padding:26px 24px 28px;">' +
        flakes(C.gold, 12) +
        '<div style="font-family:' + SERIF + ';font-size:18px;color:' + C.snow + ';margin:14px 0 6px;">Bryce Mountain Getaways</div>' +
        '<div style="font-family:' + SANS + ';font-size:12px;line-height:1.7;color:#cfd8d2;">Aspen Way South &middot; Bryce Resort &middot; Basye, VA 22810<br>' +
          '<a href="mailto:brycegetaways@gmail.com" style="color:' + C.gold + ';">brycegetaways@gmail.com</a> &middot; <a href="' + SITE + '" style="color:' + C.gold + ';">brycemountaingetaways.com</a></div>' +
        '<div style="font-family:' + SANS + ';font-size:11px;line-height:1.6;color:#9fb0a6;margin-top:14px;">' + o.unsubHtml + "</div>" +
      "</td></tr>" +

      "</table></td></tr></table></div>";

    var plain = "OUR WINTER GIFT TO YOU\n" +
      "  $" + amt + " off a stay in " + WINTER_OFFER.monthsLabel + "\n" +
      "Use promo code " + WINTER_OFFER.code + " when you book direct: " + CALENDAR + "\n" +
      "For stays from now through " + WINTER_OFFER.endsLabel + " only. One discount per stay; can't be combined with other offers, including the first-booking $50. Valid only on bookings made directly at brycemountaingetaways.com; it does not apply to bookings on Airbnb, VRBO, Booking.com or any other site.";
    return { html: html, plain: plain };
  }

  window.BMGEmailLayouts = {
    winter: winter,
    list: [{ key: "", name: "Plain text" }, { key: "winter", name: "Winter holiday (designed)" }]
  };
})();
