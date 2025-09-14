/**
 * ローディング表示を管理するサービスクラス
 */
export class LoadingService {
  #loadingElement;

  /**
   * LoadingServiceのコンストラクタ
   * @param {HTMLElement} loadingElement - ローディング表示要素
   */
  constructor(loadingElement) {
    this.#loadingElement = loadingElement;
  }

  /**
   * ローディング表示を開始する
   */
  show() {
    this.#loadingElement.classList.remove("d-none");
  }

  /**
   * ローディング表示を終了する
   */
  hide() {
    this.#loadingElement.classList.add("d-none");
  }
}
