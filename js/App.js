import { render } from "./view/html-util.js";
import { KimetuListView } from "./view/KimetuListView.js";
import { KimetuListModel } from "./model/KimetuListModel.js";
import { KimetuItemModel } from "./model/KimetuItemModel.js";
import { KimetuApiService } from "./service/KimetuApiService.js";
import { LoadingService } from "./service/LoadingService.js";

/**
 * 鬼滅の刃キャラクター一覧アプリケーションのメインクラス
 */
export class App {
  #kimetuListView = new KimetuListView();
  #kimetuListModel = new KimetuListModel([]);
  #loadingService;

  radioElement;
  kimetuListContainerElement;

  /**
   * アプリケーションのコンストラクタ
   * @param {Object} elements - DOM要素のオブジェクト
   * @param {HTMLElement} elements.radioElement - ラジオボタン要素
   * @param {HTMLElement} elements.loadingElement - ローディング表示要素
   * @param {HTMLElement} elements.kimetuListContainerElement - キャラクター一覧表示要素
   */
  constructor({ radioElement, loadingElement, kimetuListContainerElement }) {
    this.radioElement = radioElement;
    this.kimetuListContainerElement = kimetuListContainerElement;
    this.#loadingService = new LoadingService(loadingElement);
  }

  /**
   * アプリケーションとDOMの紐づけを登録する
   */
  mount() {
    this.radioElement.addEventListener("change", this.#handleChange);
    // 初期表示として「all」カテゴリのデータを読み込む
    this.#createKimetuList("all");
  }

  /**
   * アプリケーションとDOMの紐づけを解除する
   */
  unmount() {
    this.radioElement.removeEventListener("change", this.#handleChange);
  }

  /**
   * ラジオボタンが変更された時のイベントハンドラー
   * @param {Event} event - イベントオブジェクト
   */
  #handleChange = (event) => {
    this.#createKimetuList(event.target.value);
  };

  /**
   * 指定されたカテゴリの鬼滅の刃キャラクター一覧を作成する
   * @param {string} category - キャラクターカテゴリ
   */
  async #createKimetuList(category) {
    this.#loadingService.show();

    try {
      const kimetuListData = await KimetuApiService.fetchKimetuList(category);
      // APIから取得したデータをKimetuItemModelのインスタンスに変換
      const kimetuItems = kimetuListData.map((item) => new KimetuItemModel(item));
      this.#kimetuListModel = new KimetuListModel(kimetuItems);
      this.#handleViewChange();
    } catch (error) {
      console.error(`エラーが発生しました: ${error}`);
    } finally {
      this.#loadingService.hide();
    }
  }

  /**
   * ビューが変更された時の処理
   */
  #handleViewChange = () => {
    const kimetuListContainerElement = this.kimetuListContainerElement;
    const kimetuItems = this.#kimetuListModel.getKimetuItems();
    const kimetuListElement = this.#kimetuListView.createElement(kimetuItems);
    render(kimetuListElement, kimetuListContainerElement);
  };
}
