(() => {
  const ready = (fn) => document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", fn, { once: true })
    : fn();

  ready(() => {
    const toolbar = document.querySelector(".toolbar-actions");
    const qrButton = document.querySelector("#share-qr");
    if (!toolbar || !qrButton || document.querySelector("#dearly-premium-open")) return;

    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.id = "dearly-premium-open";
    openButton.className = "soft-button dearly-premium-open";
    openButton.textContent = "Premium studio · ₹29";
    qrButton.insertAdjacentElement("afterend", openButton);

    const modal = document.createElement("div");
    modal.id = "dearly-premium-modal";
    modal.className = "dearly-premium-backdrop";
    modal.hidden = true;
    modal.innerHTML = `
      <section class="dearly-premium-dialog" role="dialog" aria-modal="true" aria-labelledby="dearly-premium-title">
        <header class="dearly-premium-head">
          <div><p class="eyebrow">THE DEARLY PREMIUM STUDIO · ₹29 ONCE</p><h2 id="dearly-premium-title">Make it <em>personal.</em></h2></div>
          <button type="button" class="icon-button" id="dearly-premium-close" aria-label="Close premium studio">×</button>
        </header>
        <p class="dearly-premium-intro">Preview the premium touches for this gift. Your selected photo stays in this browser tab and is not uploaded.</p>
        <div class="dearly-premium-grid">
          <section class="dearly-premium-preview">
            <div class="dearly-avatar-scene" aria-label="Decorative 3D-style character preview">
              <div class="dearly-avatar-glow"></div>
              <div class="dearly-avatar-orbit"></div>
              <div class="dearly-avatar"><span class="dearly-avatar-hair"></span><span class="dearly-avatar-face">☺</span><span class="dearly-avatar-body"></span></div>
              <span class="dearly-avatar-spark">✦</span>
            </div>
            <strong>Your 3D character</strong>
            <span class="dearly-premium-caption">Customise the look of your character preview</span>
            <div class="dearly-avatar-controls">
              <label>Skin tone<select id="dearly-avatar-skin"><option value="warm">Warm</option><option value="light">Light</option><option value="deep">Deep</option></select></label>
              <label>Hair<select id="dearly-avatar-hair"><option value="dark">Dark</option><option value="brown">Brown</option><option value="gold">Golden</option></select></label>
              <label>Outfit<select id="dearly-avatar-outfit"><option value="sage">Sage</option><option value="rose">Rose</option><option value="blue">Blue</option></select></label>
            </div>
          </section>
          <section class="dearly-premium-person">
            <label for="dearly-recipient-photo">Recipient's picture</label>
            <input id="dearly-recipient-photo" type="file" accept="image/jpeg,image/png,image/webp">
            <div class="dearly-photo-preview" id="dearly-photo-preview"><span>♡</span><small>Choose a picture to preview</small></div>
            <p class="dearly-premium-caption">For this prototype, the photo is preview-only. It is not included in the shared gift yet.</p>
          </section>
        </div>
        <div class="dearly-premium-qr-note"><span>▦</span><p><strong>Personalised QR card</strong><br>The existing QR card opens this gift's private link. A photo-framed QR design and secure premium activation are still being built.</p></div>
        <div class="dearly-premium-footer">
          <span><strong>₹29</strong> · one-time per gift</span>
          <button type="button" class="share-qr-primary" id="dearly-premium-qr">Preview gift QR card ↗</button>
        </div>
        <p class="dearly-premium-disclaimer">Preview only — no payment is collected and premium is not unlocked. Payment verification needs a secure server; this static site cannot verify PhonePe payments.</p>
      </section>`;
    document.body.append(modal);

    const close = () => { modal.hidden = true; openButton.focus(); };
    const avatar = modal.querySelector(".dearly-avatar");
    const applyAvatar = () => {
      avatar.dataset.skin = modal.querySelector("#dearly-avatar-skin").value;
      avatar.dataset.hair = modal.querySelector("#dearly-avatar-hair").value;
      avatar.dataset.outfit = modal.querySelector("#dearly-avatar-outfit").value;
    };
    ["#dearly-avatar-skin", "#dearly-avatar-hair", "#dearly-avatar-outfit"].forEach((selector) => {
      modal.querySelector(selector).addEventListener("change", applyAvatar);
    });
    applyAvatar();
    openButton.addEventListener("click", () => {
      modal.hidden = false;
      document.querySelector("#dearly-premium-close").focus();
    });
    document.querySelector("#dearly-premium-close").addEventListener("click", close);
    modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) close();
    });

    let photoUrl = "";
    const photoInput = document.querySelector("#dearly-recipient-photo");
    photoInput.addEventListener("change", () => {
      const file = photoInput.files && photoInput.files[0];
      const preview = document.querySelector("#dearly-photo-preview");
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl = "";
      if (!file) {
        preview.innerHTML = "<span>♡</span><small>Choose a picture to preview</small>";
        return;
      }
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024) {
        photoInput.value = "";
        preview.innerHTML = "<span>!</span><small>Choose JPG, PNG or WebP under 8 MB</small>";
        return;
      }
      photoUrl = URL.createObjectURL(file);
      const image = document.createElement("img");
      image.src = photoUrl;
      image.alt = "Local preview of the selected recipient picture";
      preview.replaceChildren(image);
    });
    document.querySelector("#dearly-premium-qr").addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("dearly:recipient-photo", { detail: { url: photoUrl } }));
      close();
      qrButton.click();
    });
    window.addEventListener("beforeunload", () => { if (photoUrl) URL.revokeObjectURL(photoUrl); });
  });
})();
