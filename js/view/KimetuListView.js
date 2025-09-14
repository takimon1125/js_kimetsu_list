import { element } from "./html-util.js";
import { KimetuItemView } from "./KimetuItemView.js";

export class KimetuListView {
    /**
     * `kimetuItems`に対応するKimetuリストのHTML要素を作成して返す
     * @param {KimetuItemModel[]} KimetuItems KimetuItemModelの配列
     * @returns {Element} KimetuItemModelの配列に対応したリストのHTML要素
     */
    createElement(KimetuItems) {
        const kimetuListElement = element`<div class="row row-cols-3 mt-5"></div>`;
        // 各TodoItemモデルに対応したHTML要素を作成し、リスト要素へ追加する
        KimetuItems.forEach(KimetuItem => {
            const kimetuItemView = new KimetuItemView();
            const kimetuItemElement = kimetuItemView.createElement(KimetuItem);
            kimetuListElement.appendChild(kimetuItemElement);
        });
        return kimetuListElement;
    }
}
