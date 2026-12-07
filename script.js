(function () {
  "use strict";

  // =========================================================================
  // 1. COPY CONTACT DETAILS TO CLIPBOARD (NO DOWNLOAD)
  // =========================================================================
  function copyContactDetails() {
    var contactText = [
      "Ms. SURYA R",
      "Business Development Manager",
      "KRISH IT SOLUTIONS",
      "Mobile: +971 557359193",
      "Email: surya.r@krishit.com",
      "Website: https://www.krishit.com",
      "Global Presence: UAE | India | Oman | UK"
    ].join("\n");

    function onCopySuccess() {
      var desktopLabel = document.getElementById("copyContactLabel");
      var mobileLabel = document.getElementById("mobileCopyLabel");

      if (desktopLabel) desktopLabel.textContent = "Contact Copied";
      if (mobileLabel) mobileLabel.textContent = "Copied";

      showToast("Contact details copied to clipboard");

      setTimeout(function () {
        if (desktopLabel) desktopLabel.textContent = "Copy Contact Details";
        if (mobileLabel) mobileLabel.textContent = "Copy Contact";
      }, 2200);
    }

    function fallbackCopy() {
      var tempInput = document.createElement("textarea");
      tempInput.value = contactText;
      tempInput.setAttribute("readonly", "");
      tempInput.style.position = "absolute";
      tempInput.style.left = "-9999px";
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand("copy");
        onCopySuccess();
      } catch (err) {
        showToast("Unable to copy contact details");
      }
      document.body.removeChild(tempInput);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(contactText).then(onCopySuccess).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  var copyContactBtn = document.getElementById("copyContactBtn");
  var mobileCopyBtn = document.getElementById("mobileCopyBtn");

  if (copyContactBtn) copyContactBtn.addEventListener("click", copyContactDetails);
  if (mobileCopyBtn) mobileCopyBtn.addEventListener("click", copyContactDetails);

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
      if (activePanel) {
        activePanel.classList.add("active");
      }
    });
  });

  // =========================================================================
  // 3. SHARE MODAL & QR CODE GENERATOR
  // =========================================================================
  var shareCardBtn = document.getElementById("shareCardBtn");
  var qrModal = document.getElementById("qrModal");
  var closeModalBtn = document.getElementById("closeModalBtn");
  var qrcodeContainer = document.getElementById("qrcodeContainer");
  var copyLinkBtn = document.getElementById("copyLinkBtn");
  var copyLinkText = document.getElementById("copyLinkText");
  var nativeShareBtn = document.getElementById("nativeShareBtn");

  var qrGenerated = false;
  var currentUrl = window.location.href;

  function renderQRCode() {
    if (qrGenerated || !qrcodeContainer) return;
    qrcodeContainer.innerHTML = "";

    if (typeof QRCode !== "undefined") {
      new QRCode(qrcodeContainer, {
        text: currentUrl,
        width: 190,
        height: 190,
        colorDark: "#0A2540",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.H
      });
      qrGenerated = true;
    } else {
      // Fallback image if offline or CDN blocked
      var img = document.createElement("img");
      img.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=190x190&color=0A2540&data=" +
        encodeURIComponent(currentUrl);
      img.alt = "QR Code for Ms. Surya R Business Card";
      img.width = 190;
      img.height = 190;
      qrcodeContainer.appendChild(img);
      qrGenerated = true;
    }
  }

  function openModal() {
    renderQRCode();
    if (qrModal) {
      qrModal.hidden = false;
    }
    if (navigator.share && nativeShareBtn) {
      nativeShareBtn.style.display = "inline-flex";
    }
  }

  function closeModal() {
    if (qrModal) {
      qrModal.hidden = true;
    }
  }

  if (shareCardBtn) shareCardBtn.addEventListener("click", openModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

  if (qrModal) {
    qrModal.addEventListener("click", function (e) {
      if (e.target === qrModal) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && qrModal && !qrModal.hidden) {
      closeModal();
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
      } else {
        showToast("Copy URL from browser address bar");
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