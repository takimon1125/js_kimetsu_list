export class KimetuListModel{
    #items;
    /**
     * @param {KimetuItemModel[]} [items] 初期アイテム一覧（デフォルトは空の配列）
     */
    constructor(items = []) {
        this.#items = items;
    }

    /**
     * 表示できるTodoItemの配列を返す
     * @returns {KimetuItemModel[]}
     */
    getKimetuItems() {
        return this.#items;
    }
}
