(() => {
    const $counter = document.getElementById("js-counter");

    const clickHandler = () => {
      $counter.textContent = 0;
      $counter.style.color = "black"; // リセットしたら黒に戻す
    };

    document
      .getElementById("js-reset-button")
      .addEventListener("click", clickHandler);
  })();



//教科書コード
//(() => {
//    const $counter = document.getElementById("js-counter");
//    const clickHandler = () => {
//        $counter.textContent = 0;
//    };
//    document.getElementById("js-reset-button").addEventListener("click", clickHandler);
//})();
