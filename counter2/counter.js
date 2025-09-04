(() => {
    const $counter = document.getElementById("js-counter");

    const updateColor = () => {
      const currentCount = parseInt($counter.textContent);
      if (currentCount > 0) {
        $counter.style.color = "green";
      } else if (currentCount < 0) {
        $counter.style.color = "red";
      } else {
        $counter.style.color = "black";
      }
    };

    const clickHandler = (e) => {
      const $targetButton = e.currentTarget;
      let currentCount = parseInt($counter.textContent);
      if ($targetButton.textContent === "+") {
        $counter.textContent = currentCount + 1;
      } else {
        $counter.textContent = currentCount - 1;
      }
      updateColor(); // 値を更新したあとに色も更新
    };

    for (let index = 0; index < document.getElementsByClassName("js-button").length; index++) {
      document.getElementsByClassName("js-button")[index].addEventListener("click", (e) => clickHandler(e));
    }

    updateColor(); // 初期状態（0）の色も設定
  })();





//教科書コード
//
// (() => {
//    const $counter = document.getElementById("js-counter");

// const clickHandler = (e) => {
//    const $targetButton = e.currentTarget;
//    let currentCount = parseInt($counter.textContent);
//    if ($targetButton.textContent === "+") {
//        $counter.textContent = currentCount + 1;
//    } else {
//        $counter.textContent = currentCount - 1;
//    }
//}

//for (let index = 0; index < document.getElementsByClassName("js-button").length; index++) {
//     document.getElementsByClassName("js-button")[index].addEventListener("click", (e) => clickHandler(e));
//}
//})();
