(function () {
  "use strict";

  // =========================================================================
  // 1. SAVE CONTACT MODAL (ZERO-FEAR OPTIONS)
  // =========================================================================
  var saveModal = document.getElementById("saveModal");
  var saveVcfBtn = document.getElementById("saveVcfBtn");
  var mobileSaveBtn = document.getElementById("mobileSaveBtn");
  var closeSaveModalBtn = document.getElementById("closeSaveModalBtn");
  var copyDetailsBtn = document.getElementById("copyDetailsBtn");

  function openSaveModal() {
    if (saveModal) saveModal.hidden = false;
  }

  function closeSaveModal() {
    if (saveModal) saveModal.hidden = true;
  }

  if (saveVcfBtn) saveVcfBtn.addEventListener("click", openSaveModal);
  if (mobileSaveBtn) mobileSaveBtn.addEventListener("click", openSaveModal);
  if (closeSaveModalBtn) closeSaveModalBtn.addEventListener("click", closeSaveModal);

  if (saveModal) {
    saveModal.addEventListener("click", function (e) {
      if (e.target === saveModal) closeSaveModal();
    });
  }

  if (copyDetailsBtn) {
    copyDetailsBtn.addEventListener("click", function () {
      var contactText = [
        "Ms. Surya R",
        "Business Development Manager — Krish IT Solutions",
        "Mobile: +971 557359193",
        "Email: surya.r@krishit.com",
        "Website: https://www.krishit.com",
        "Global Presence: UAE | India | Oman | UK"
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(contactText).then(function () {
          showToast("All contact details copied");
          closeSaveModal();
        });
      } else {
        showToast("Please copy details from the card");
      }
    });
  }

  // =========================================================================
  // 2. KRISHAI SOLUTIONS TAB SWITCHER (01 - 04)
  // =========================================================================
  var tabButtons = document.querySelectorAll(".sol-tab");
  var tabPanels = document.querySelectorAll(".sol-panel");

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-target");

      tabButtons.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });

      tabPanels.forEach(function (panel) {
        panel.classList.remove("active");
      });

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      var activePanel = document.getElementById(targetId);
      if (activePanel) activePanel.classList.add("active");
    });
  });

  // =========================================================================
  // 3. SHARE MODAL & DUAL QR CODE (WEBSITE URL + DIRECT CONTACT VCARD)
  // =========================================================================
  var shareCardBtn = document.getElementById("shareCardBtn");
  var qrModal = document.getElementById("qrModal");
  var closeModalBtn = document.getElementById("closeModalBtn");
  var qrcodeContainer = document.getElementById("qrcodeContainer");
  var qrSubtitle = document.getElementById("qrSubtitle");
  var qrOwnerLabel = document.getElementById("qrOwnerLabel");
  var qrModeBtns = document.querySelectorAll(".qr-mode-btn");
  var copyLinkBtn = document.getElementById("copyLinkBtn");
  var copyLinkText = document.getElementById("copyLinkText");
  var nativeShareBtn = document.getElementById("nativeShareBtn");

  var currentUrl = window.location.href;
  var directVCardString = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:R;Surya;;Ms.;",
    "FN:Ms. Surya R",
    "ORG:Krish IT Solutions",
    "TITLE:Business Development Manager",
    "TEL;TYPE=CELL:+971557359193",
    "EMAIL:surya.r@krishit.com",
    "URL:https://www.krishit.com",
    "END:VCARD"
  ].join("\n");

  function renderQRCode(mode) {
    if (!qrcodeContainer) return;
    qrcodeContainer.innerHTML = "";

    var qrPayload = mode === "vcard" ? directVCardString : currentUrl;

    if (qrSubtitle && qrOwnerLabel) {
      if (mode === "vcard") {
        qrSubtitle.textContent = "Scan with phone camera to add directly to Contacts (no download)";
        qrOwnerLabel.textContent = "Direct Contact Card • Ms. SURYA R";
      } else {
        qrSubtitle.textContent = "Scan to open Ms. Surya R’s digital web card";
        qrOwnerLabel.textContent = "Ms. SURYA R • Krish IT Solutions";
      }
    }

    if (typeof QRCode !== "undefined") {
      new QRCode(qrcodeContainer, {
        text: qrPayload,
        width: 196,
        height: 196,
        colorDark: "#0A2540",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.M
      });
    } else {
      var img = document.createElement("img");
      img.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=196x196&color=0A2540&data=" +
        encodeURIComponent(qrPayload);
      img.alt = "QR Code for Ms. Surya R";
      img.width = 196;
      img.height = 196;
      qrcodeContainer.appendChild(img);
    }
  }

  qrModeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      qrModeBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      renderQRCode(btn.getAttribute("data-qr-mode"));
    });
  });

  function openQrModal() {
    var activeBtn = document.querySelector(".qr-mode-btn.active");
    var mode = activeBtn ? activeBtn.getAttribute("data-qr-mode") : "url";
    renderQRCode(mode);

    if (qrModal) qrModal.hidden = false;
    if (navigator.share && nativeShareBtn) {
      nativeShareBtn.style.display = "inline-flex";
    }
  }

  function closeQrModal() {
    if (qrModal) qrModal.hidden = true;
  }

  if (shareCardBtn) shareCardBtn.addEventListener("click", openQrModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeQrModal);

  if (qrModal) {
    qrModal.addEventListener("click", function (e) {
      if (e.target === qrModal) closeQrModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (qrModal && !qrModal.hidden) closeQrModal();
      if (saveModal && !saveModal.hidden) closeSaveModal();
    }
  });

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentUrl).then(function () {
          copyLinkText.textContent = "Link Copied";
          showToast("Card link copied to clipboard");
          setTimeout(function () {
            copyLinkText.textContent = "Copy Card Link";
          }, 2200);
        });
      }
    });
  }

  if (nativeShareBtn && navigator.share) {
    nativeShareBtn.addEventListener("click", function () {
      navigator
        .share({
          title: "Ms. Surya R — Krish IT Solutions",
          text: "Business Development Manager | SAP • AI • Digital Transformation",
          url: currentUrl
        })
        .catch(function () {});
    });
  }

  // =========================================================================
  // 4. TOAST NOTIFICATION HELPER
  // =========================================================================
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2600);
  }
})();