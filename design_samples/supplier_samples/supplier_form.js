async function loadPart(url, targetId) {
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`読み込み失敗: ${url} (${res.status})`);
    return;
  }
  const html = await res.text();
  const target = document.getElementById(targetId);
  if (target) {
    target.innerHTML = html;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadPart(
    "../layout_samples/header_common_samples.html",
    "common-header_samples",
  );
  await loadPart("./supplier_header_samples.html", "supplier-header_samples");
  await loadPart(
    "./supplier_new_form_samples.html",
    "supplier-new-form_samples",
  );
  await loadPart("./supplier_main_samples.html", "supplier-main_samples");
});

// 国内 / 海外の切り替え処理
document.addEventListener("change", (event) => {
  const target = event.target;
  if (!target.matches('input[name^="region_"]')) return;

  const card = target.closest(".supplier-entry");
  if (!card) return;

  const isOverseas = target.id.startsWith("overseas_");
  const furiganaInput = card.querySelector(".address-furigana-input");
  const addressInput = card.querySelector(".address-main-input");
  const postalInput = card.querySelector(".postal-code-input");

  if (furiganaInput) {
    const col = furiganaInput.closest('[class*="col-"]') || furiganaInput;
    col.style.display = isOverseas ? "none" : "";
  }

  if (addressInput) {
    addressInput.placeholder = isOverseas
      ? "例：123 Main St, Suite 400, Toronto, ON, Canada"
      : "例：東京都千代田区千代田1-1 サンプルビル3F";
  }

  if (postalInput) {
    postalInput.placeholder = isOverseas
      ? "例：M5V 3L9 / 10001 / 空欄可"
      : "例：100-0001";
  }
});

// 「＋ もう1社分の入力枠を追加」の処理
document.addEventListener("click", (event) => {
  const addBtn = event.target.closest("#add-entry-btn");
  if (!addBtn) return;

  const formList = document.getElementById("supplier-form-list");
  if (!formList) return;

  const firstCard = formList.querySelector(".supplier-entry");
  if (!firstCard) return;

  const newIndex = formList.querySelectorAll(".supplier-entry").length + 1;
  const clonedCard = firstCard.cloneNode(true);

  const badge = clonedCard.querySelector(".entry-number");
  if (badge) badge.textContent = `取引先 #${newIndex}`;

  clonedCard.querySelectorAll("input").forEach((input) => {
    if (input.type === "radio" || input.type === "checkbox") {
      input.checked = false;
    } else if (input.type !== "time") {
      input.value = "";
    }
  });

  const furiganaInput = clonedCard.querySelector(".address-furigana-input");
  if (furiganaInput) {
    const col = furiganaInput.closest('[class*="col-"]') || furiganaInput;
    col.style.display = "";
  }

  const domesticRadio = clonedCard.querySelector('input[id^="domestic_"]');
  const overseasRadio = clonedCard.querySelector('input[id^="overseas_"]');
  const domesticLabel = domesticRadio
    ? clonedCard.querySelector(`label[for="${domesticRadio.id}"]`)
    : null;
  const overseasLabel = overseasRadio
    ? clonedCard.querySelector(`label[for="${overseasRadio.id}"]`)
    : null;

  if (domesticRadio && overseasRadio) {
    domesticRadio.name = `region_${newIndex}`;
    overseasRadio.name = `region_${newIndex}`;
    domesticRadio.id = `domestic_${newIndex}`;
    overseasRadio.id = `overseas_${newIndex}`;
    domesticRadio.checked = true;

    if (domesticLabel) domesticLabel.htmlFor = domesticRadio.id;
    if (overseasLabel) overseasLabel.htmlFor = overseasRadio.id;
  }

  formList.appendChild(clonedCard);
});
