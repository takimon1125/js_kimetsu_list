/**
 * 鬼滅の刃APIとの通信を担当するサービスクラス
 */
export class KimetuApiService {
  static #BASE_URL = "https://ihatov08.github.io/kimetsu_api/api";

  /**
   * 指定されたカテゴリの鬼滅の刃キャラクター一覧を取得する
   * @param {string} category - キャラクターカテゴリ
   * @returns {Promise<Array>} キャラクター一覧の配列
   * @throws {Error} APIリクエストが失敗した場合
   */
  static async fetchKimetuList(category) {
    const url = `${this.#BASE_URL}/${category}.json`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`APIリクエストエラー:`, error);
      throw error;
    }
  }
}
