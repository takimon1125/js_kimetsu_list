export class KimetuItemModel {
  /** @type {string} Kimetuアイテムのタイトル */
  name;
  /** @type {boolean} Kimetuアイテムが完了済みならばtrue、そうでない場合はfalse */
  image;
  /** @type {string} Kimetuアイテムのタイトル */
  category;
  /**
   * @param {{ name: string, image: string, category: string }}
   */
  constructor({ name, image, category }) {
    this.name = name;
    this.image = image;
    this.category = category;
  }
}
