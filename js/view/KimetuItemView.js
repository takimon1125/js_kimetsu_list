import { element } from "./html-util.js";

export class KimetuItemView {
    /**
     * `kimetuItem`に対応するKimetuアイテムのHTML要素を作成して返す
     * @param {KimetuItemModel} KimetuItem
     * @returns {Element}
     */
    createElement(KimetuItem) {
        const kimetuItemElement = element`<div class="col mb-5">
                    <div class="col card">
                        <img src="https://ihatov08.github.io/${KimetuItem.image}"
                            class="card-img-top" alt="">
                        <div class="card-body">
                            <h5 class="card-title">${KimetuItem.name}</h5>
                            <h6 class="card-subtitle mb-2 text-body-secondary">${KimetuItem.category}</h6>
                        </div>
                    </div>
                </div>`;
        // 作成したKimetuアイテムのHTML要素を返す
        return kimetuItemElement;
    }
}
