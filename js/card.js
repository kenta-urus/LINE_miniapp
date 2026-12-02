//##################################################
// card.js（表示専用）
//##################################################
//**************************************************
// カード表示
//**************************************************
export function showCard(base64Image) {
    const img = document.getElementById("card");
    if (base64Image && base64Image.startsWith("data:image")) {
        img.src = base64Image;
    } else {
        img.src = "default_card.png";
        //img.src = "./img/診察券.png";
    }
}

//**************************************************
// ローカルカードロード
//**************************************************
export function loadLocalCard() {
    const savedImage = localStorage.getItem("clinic_card_image");
    if (savedImage && savedImage.startsWith("data:image")) {
        showCard(savedImage);
        return true;
    }
    return false;
}

//**************************************************
// スクリーン表示
//**************************************************
export function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => {
        s.style.display = "none";
    });

    const target = document.getElementById(id);

    if (target) {
        target.style.display = "block";
    } else {
        console.error("画面が見つかりません:", id);
    }
}
